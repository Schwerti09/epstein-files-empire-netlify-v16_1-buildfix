import fs from "node:fs";

function ok(msg){ console.log("✅", msg); }
function warn(msg){ console.warn("⚠️", msg); }

const must = [
  "netlify.toml",
  "site/index.html",
  "site/styles.css",
  "netlify/functions/checkout.mjs",
  "netlify/functions/sitemap.mjs"
];

let good = true;
for (const f of must){
  if (!fs.existsSync(f)){
    warn(`Missing ${f}`);
    good = false;
  } else {
    ok(`Found ${f}`);
  }
}

if (!fs.existsSync("site")){
  warn("Publish folder 'site' missing. Netlify publish must be 'site'.");
  good = false;
}

if (!good){
  warn("Build sanity check failed. Ensure Netlify Base directory is empty and publish='site'.");
} else {
  ok("Netlify sanity check passed.");
}
