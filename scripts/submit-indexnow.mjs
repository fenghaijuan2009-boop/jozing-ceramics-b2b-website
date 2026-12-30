import { execFileSync } from "node:child_process";

const host = "www.jozing.com";
const origin = `https://${host}`;
const key = "6f3e9a2c84b741d5a7e8c12f90b6d431";
const keyLocation = `${origin}/${key}.txt`;

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const submitAll = args.includes("--all");
const changedMode = args.includes("--changed") || !submitAll;
const urlsArg = args.find((arg) => arg.startsWith("--urls="));
const baseArg = args.find((arg) => arg.startsWith("--base="));

const keyResponse = await fetch(keyLocation, { signal: AbortSignal.timeout(30000) });
if (!keyResponse.ok || (await keyResponse.text()).trim() !== key) {
  throw new Error("Live IndexNow ownership file is missing or invalid.");
}

const sitemapResponse = await fetch(`${origin}/sitemap.xml`, { signal: AbortSignal.timeout(30000) });
if (!sitemapResponse.ok) throw new Error(`Sitemap returned ${sitemapResponse.status}`);
const sitemap = await sitemapResponse.text();
const sitemapUrls = [...new Set([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].replaceAll("&amp;", "&")))];
if (!sitemapUrls.length) throw new Error("No URLs found in the live sitemap.");

const sitemapSet = new Set(sitemapUrls);

function validateUrls(list) {
  if (list.length > 10000) throw new Error("URL list exceeds IndexNow limit.");
  for (const value of list) {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.host !== host || url.search || url.hash) {
      throw new Error(`Unsupported URL: ${value}`);
    }
  }
}

function getChangedFiles() {
  const baseRef = baseArg ? baseArg.slice("--base=".length) : process.env.INDEXNOW_BASE_SHA || "HEAD~1";
  try {
    const out = execFileSync("git", ["diff", "--name-only", baseRef, "HEAD"], { encoding: "utf8" });
    return out.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  } catch {
    return [];
  }
}

function mapChangedFilesToUrls(files) {
  const matched = new Set();

  for (const file of files) {
    const norm = file.replace(/\\/g, "/");

    if (norm === "app/page.tsx" || norm.startsWith("app/home-")) {
      matched.add(`${origin}/`);
      continue;
    }

    const staticPageMatch = norm.match(/^app\/(.+)\/page\.tsx$/);
    if (staticPageMatch && !staticPageMatch[1].includes("[")) {
      const candidate = `${origin}/${staticPageMatch[1]}/`;
      if (sitemapSet.has(candidate)) matched.add(candidate);
      continue;
    }

    if (norm === "app/guides/[slug]/page.tsx" || norm === "app/guides/guide-data.ts") {
      for (const u of sitemapUrls) if (u.startsWith(`${origin}/guides/`)) matched.add(u);
      continue;
    }

    if (norm === "app/blog/[slug]/page.tsx" || norm === "lib/blog-posts.ts") {
      for (const u of sitemapUrls) if (u.startsWith(`${origin}/blog/`)) matched.add(u);
      continue;
    }

    if (norm === "app/stock/[category]/page.tsx" || norm === "app/stock/buying-pages.ts" || norm === "app/stock-categories.ts") {
      for (const u of sitemapUrls) if (u.startsWith(`${origin}/stock/`)) matched.add(u);
      continue;
    }

    if (norm.startsWith("app/africa/")) {
      for (const u of sitemapUrls) if (u.startsWith(`${origin}/africa/`)) matched.add(u);
      continue;
    }

    if (norm === "app/llms.txt/route.ts" || norm === "lib/llms-reference.ts") {
      matched.add(`${origin}/llms.txt`);
      continue;
    }

    if (norm === "app/llms-full.txt/route.ts" || norm === "lib/supplier-facts.ts") {
      matched.add(`${origin}/llms-full.txt`);
      continue;
    }

    if (norm.startsWith("app/imported-") || norm === "app/products/[slug]/page.tsx" || norm === "app/product-seo.ts") {
      matched.add(`${origin}/stock/`);
      matched.add(`${origin}/stock/catalog/`);
      continue;
    }
  }

  return [...matched];
}

let urlList = [];
if (urlsArg) {
  urlList = [...new Set(urlsArg.slice("--urls=".length).split(",").map((u) => u.trim()).filter(Boolean))];
} else if (submitAll) {
  urlList = sitemapUrls;
} else if (changedMode) {
  const changedFiles = getChangedFiles();
  urlList = mapChangedFilesToUrls(changedFiles);
}

validateUrls(urlList);

if (!urlList.length) {
  console.log("No changed canonical URLs detected for this commit; skipping IndexNow submission to avoid batch-mode spam.");
  process.exit(0);
}

if (dryRun) {
  console.log(`Dry run (${submitAll ? "all" : urlsArg ? "explicit" : "changed"}): ${urlList.length} canonical URLs ready; no submission sent.`);
  console.log(urlList.join("\n"));
  process.exit(0);
}

let response;
if (urlList.length === 1) {
  const singleEndpoint = `https://api.indexnow.org/indexnow?url=${encodeURIComponent(urlList[0])}&key=${encodeURIComponent(key)}&keyLocation=${encodeURIComponent(keyLocation)}`;
  response = await fetch(singleEndpoint, { method: "GET", signal: AbortSignal.timeout(30000) });
} else {
  response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    signal: AbortSignal.timeout(30000),
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key, keyLocation, urlList }),
  });
}

if (![200, 202].includes(response.status)) {
  throw new Error(`IndexNow returned ${response.status}: ${await response.text()}`);
}

console.log(
  `IndexNow received ${urlList.length} JOZING URL(s) (${response.status}); ${
    response.status === 202 ? "key validation pending" : "submission successful"
  }. This does not confirm indexing.`
);
