// Isolated, network-free checks against the actual form and tracking components.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import ts from "typescript";

const vars = new Map();
const storage = { getItem: k => vars.get(k) ?? null, setItem: (k,v) => vars.set(k,v), removeItem:k=>vars.delete(k) };
const scripts = [], cleanups = [], hits = [], requests = [];
const document = Object.assign(new EventTarget(), {
  title:"Contact", referrer:"https://chatgpt.com/c/not-public", querySelector:()=>null,
  head: { appendChild:s=>scripts.push(s) }, createElement:()=>({dataset:{},remove(){}}),
});
const window = Object.assign(new EventTarget(), { gtag:(...args)=>hits.push(args) });
let consent = "unset", scenario = "fresh", inputs = {}, valid = true;
const react = {
  useEffect:fn=>{const dispose=fn(); if(dispose) cleanups.push(dispose);},
  useRef:current=>({current}),
  useState:value=>[value===null?consent:value,()=>{}],
};
const libs = new Map([
  ["react",react], ["react/jsx-runtime",{jsx:(tag,props)=>({tag,props}),jsxs:(tag,props)=>({tag,props})}],
  ["next/navigation",{usePathname:()=>"/contact/"}]
]);
const context = {
  document, window, crypto, localStorage:storage, sessionStorage:storage, URL, URLSearchParams, CustomEvent,
  AbortSignal, location:new URL("https://www.jozing.com/contact/?message=do-not-forward&country=Kenya"),
  FormData:class { entries(){return Object.entries(inputs);} },
  fetch:async (path, opts)=>{
    assert.equal(path, "/api/inquiries/");
    const body = JSON.parse(opts.body);
    requests.push(body);
    return Response.json({saved:scenario!=="failed", reference:scenario==="mismatch"?"unrelated":body.reference},
      {status:scenario==="duplicate"?200:scenario==="failed"?503:201});
  }
};
for(const file of ["analytics-attribution","inquiry-utils","ads-measurement","visit-source","inquiry-form","site-analytics"]){
  const src=readFileSync(new URL("../app/"+file+(file==="inquiry-form"||file==="site-analytics"?".tsx":".ts"),import.meta.url),"utf8");
  const { outputText }=ts.transpileModule(src,{compilerOptions:{jsx:ts.JsxEmit.ReactJSX,module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
  const exports={};
  runInNewContext(outputText,{...context,exports,require:k=>{assert(libs.has(k),k);return libs.get(k);}});
  libs.set("./"+file,exports);
}
const mount=()=>libs.get("./site-analytics").SiteAnalytics({measurementId:"G-TEST000000"});
const unmount=()=>{while(cleanups.length)cleanups.pop()();};
const submit=async(mode,fields={})=>{
  scenario=mode;
  inputs={country:"Kenya",quantity:"10 tons",email:"private@example.invalid",product:"Crockery",consent:"on",purchaseType:"Ready stock",message:"do-not-forward",...fields};
  const form=libs.get("./inquiry-form").InquiryForm({});
  form.props.ref.current={reportValidity:()=>valid};
  form.props.onSubmit({preventDefault(){}});
  await new Promise(resolve=>setImmediate(resolve));
};
const counts=name=>hits.filter(h=>h[0]==="event"&&h[1]===name).length;
mount(); unmount();
consent="declined"; mount(); await submit("fresh");
assert(!requests[0].visit);
assert.equal(hits.length,0);assert.equal(scripts.length,0);
unmount();
consent="accepted";storage.setItem(libs.get("./visit-source").consentKey,consent);mount();
assert.equal(scripts.length,1);
assert.equal(counts("page_view"),1);
assert(hits.some(h=>h[0]==="config" && h[2].campaign_source==="chatgpt" && h[2].send_page_view===false));
valid=false;await submit("fresh");valid=true;
assert.equal(requests.length,1);
for (const mode of ["duplicate","failed","mismatch"]) await submit(mode);
await submit("fresh",{message:"TEST ONLY"});
assert(!requests.at(-1).visit);
document.dispatchEvent(new CustomEvent("jozing:inquiry-handoff",{detail:{purchase_type:"Ready stock",source_group:"stock",channel:"whatsapp"}}));
assert.equal(counts("inquiry_handoff"),1);
assert.equal(counts("conversion"),0);
assert.equal(counts("inquiry_saved"),0);
let saved;
document.addEventListener("jozing:inquiry-saved",e=>saved=e.detail);
await submit("fresh");
assert.equal(requests.at(-1).visit.provider,"chatgpt");
assert.equal(requests.at(-1).measurementConsent,true);
document.dispatchEvent(new CustomEvent("jozing:inquiry-saved",{detail:saved}));
assert.equal(counts("inquiry_saved"),1);
assert.equal(counts("conversion"),1);
assert.equal(hits.find(h=>h[1]==="inquiry_saved")[2].visit_source,"chatgpt");
assert(!/private@|do-not-forward|not-public|Kenya|JZ-/.test(JSON.stringify(hits)));
unmount();
console.log("PASS: opt-in and decline, actual form with synthetic responses, bad IDs, outages, tests, duplicate events, handoff, one new save, no personal data in tags.");
