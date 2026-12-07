/**
 * Adds (or updates) specific client logos in Sanity without touching any
 * other content. Unlike migrate.mjs, this does not rewrite blogs or projects.
 *
 * Usage (from the repo root, with SANITY_API_TOKEN = an Editor token in .env.local):
 *   node --env-file=.env.local sanity/add-client-logos.mjs
 */
import { createClient } from "@sanity/client";
import { readFileSync } from "node:fs";
import path from "node:path";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_TOKEN;

if (!projectId || !token) {
  console.error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_API_TOKEN (needs write access).");
  process.exit(1);
}

const client = createClient({ projectId, dataset, token, apiVersion: "2024-01-01", useCdn: false });

// Only the logos listed here are uploaded. Already-added logos (RoadX, Hubline,
// GoGlobal at orders 10–12) are left out so they are not re-uploaded.
const logos = [
  { name: "Mr Bhahuk Gaming", src: "/client-logos/bhahuk-gaming.png", slug: "bhahuk-gaming", order: 13, fit: "mark" },
  { name: "Mr JD Gaming", src: "/client-logos/jd-gaming.png", slug: "jd-gaming", order: 14, fit: "mark" }
];

for (const logo of logos) {
  const buffer = readFileSync(path.join(process.cwd(), "public", logo.src));
  const asset = await client.assets.upload("image", buffer, { filename: `logo-${logo.slug}.png` });
  const doc = {
    _id: `clientLogo-${logo.slug}`,
    _type: "clientLogo",
    clientName: logo.name,
    logo: { _type: "image", asset: { _type: "reference", _ref: asset._id }, alt: `${logo.name} logo` },
    logoBackground: "transparent",
    fit: logo.fit === "mark" ? "mark" : "default",
    displayOrder: logo.order,
    published: true
  };
  await client.createOrReplace(doc);
  console.log(`✓ ${logo.name} -> ${doc._id}`);
}
