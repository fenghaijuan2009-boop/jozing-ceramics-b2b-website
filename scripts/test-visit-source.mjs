import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";
import { inquirySource, isTestBrief, validateVisitSource } from "../app/inquiry-utils.ts";

const source = await readFile(new URL("../app/visit-source.ts", import.meta.url), "utf8");
const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText
  .replace(/from "\.\/(analytics-attribution|inquiry-utils)"/g, (_, file) => "from " + JSON.stringify(new URL("../app/" + file + ".ts", import.meta.url).href));
const { entrySource, aiCampaign, safeReferrer, startVisit, clearVisit, consentKey, inquiryVisit } =
  await import("data:text/javascript;base64," + Buffer.from(js).toString("base64"));

const path = "/africa/east-africa-kenya-tanzania-crockery/";
for (const [domain, provider] of [["www.perplexity.ai","perplexity"],["chatgpt.com","chatgpt"],
  ["gemini.google.com","gemini"],["claude.ai","claude"],["copilot.microsoft.com","copilot"],
  ["chat.deepseek.com","deepseek"],["grok.com","grok"]]) {
  const v = entrySource("", "https://" + domain + "/private?name=buyer", path);
  assert.deepEqual(v, { provider, signal: "ai_referrer", landing: "stock" });
  assert.deepEqual(aiCampaign(v), { campaign_source: provider, campaign_medium: "referral" });
}
assert.equal(entrySource("", "https://www.google.co.ke/search?q=private", path).provider, "google");
assert.deepEqual(aiCampaign(entrySource("", "https://bing.com/search", path)), {});
assert.equal(entrySource("", "https://chatgpt.com.untrusted.test", path).provider, "other_referral");
assert.equal(entrySource("?utm_source=chatgpt.com&utm_source=example", "", path), null);
assert.equal(entrySource("?utm_source=chatgpt.com&gclid=example_test_123","",path).signal, "ad_link");
assert.equal(entrySource("?utm_source=chatgpt.com", "", path).provider, "chatgpt");
assert.equal(entrySource("?utm_source=other", "https://www.jozing.com/", path), null);
assert.equal(safeReferrer("https://www.google.com/search?q=private"), "https://google.com/");
assert.equal(safeReferrer("https://secret.example.com/path"), "");
assert.equal(validateVisitSource({ provider: "google", signal: "ai_referrer", landing: "stock" }), undefined);
assert.equal(inquirySource(new URLSearchParams("productUrl=/products/plates/"), "/contact/", ""), "/products/plates/");
assert.equal(inquirySource(new URLSearchParams(), "/contact/", "https://www.jozing.com" + path), path);
assert.equal(isTestBrief({message:"test ONLY"}), true);
const values = new Map();
globalThis.sessionStorage = { getItem:k => values.get(k), setItem:(k,v) => values.set(k,v), removeItem:k=>values.delete(k) };
globalThis.localStorage = { getItem:k => k === consentKey ? "accepted" : null };
globalThis.location = { search:"?utm_source=chatgpt.com&message=private", pathname:path };
globalThis.document = { referrer:"" };
const first = startVisit();
assert.equal(first.provider, "chatgpt");
assert(!JSON.stringify([...values]).includes("private"));
globalThis.document.referrer = "https://www.jozing.com" + path;
globalThis.location = { search:"", pathname:"/contact/" };
assert.deepEqual(startVisit(), first);
assert.deepEqual(inquiryVisit(), first);
globalThis.document.referrer = "https://www.bing.com/";
assert.equal(startVisit().provider, "bing");
const now = Date.now;
Date.now = () => now() + 31 * 60 * 1000;
assert.equal(inquiryVisit(), undefined);
Date.now = now;
clearVisit();
assert.equal(values.size, 0);
console.log("PASS: allowlisted referral signals, expiry, campaign priority, consent cleanup, no raw links and cross-page source.");
