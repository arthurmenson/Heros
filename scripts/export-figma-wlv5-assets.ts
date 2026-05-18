/**
 * Export image assets from Figma for /weight-loss-v5 mobile.
 *
 * Hits the Figma REST API to render specific node IDs as PNG (or SVG for
 * vector-only nodes), downloads each, and saves to /public/wlv5/. Reports
 * a diff so designers see what actually changed.
 *
 * Usage:
 *   FIGMA_API_TOKEN=<figd_...> npx tsx scripts/export-figma-wlv5-assets.ts
 *   FIGMA_API_TOKEN=<figd_...> npx tsx scripts/export-figma-wlv5-assets.ts --dry-run
 *
 * After this runs, follow up with:
 *   STRAPI_API_TOKEN_SEED=<token> npx tsx scripts/upload-strapi-wlv5-media.ts
 * to push the refreshed assets to Strapi.
 */

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const DRY_RUN = process.argv.includes("--dry-run");
const TOKEN = process.env.FIGMA_API_TOKEN;
const FILE_KEY = "QgKSko54U1jzY84FtQlczC";
const PUBLIC_DIR = path.resolve(process.cwd(), "public/wlv5");
const SCALE = 2; // 2× for retina

// ---------------------------------------------------------------------------
// Mapping: Figma node ID  /public/wlv5/<filename>
//
// Format: { "<format>": "<filename>" }
// format is "png" or "svg". PNG for raster product photos; SVG for icons/
// wordmarks. NEW files (not yet in /public/wlv5/) are flagged with "new":true
// so the diff report distinguishes added assets from refreshed assets.
// ---------------------------------------------------------------------------
type Mapping = {
  format: "png" | "svg";
  file: string;
  description: string;
  isNew?: boolean;
};

const NODE_MAP: Record<string, Mapping> = {
  // ---- Hero ----
  "8713:345": {
    format: "png",
    file: "hero-mobile.png",
    description: "Mobile hero product photo (vial + pen, horizontal)",
  },

  // ---- Insurance Check ----
  "8200:334": {
    format: "png",
    file: "testimonial-1.png",
    description: "Insurance-check customer photo (Frame-2085667765_2.avif)",
  },

  // ---- Same Molecules cream callout ----
  // Note: 8200:344 is the Zepbound molecule mask group. Only export if we
  // want to display the molecule comparison; not currently rendered on mobile.

  // ---- Why GLP-1 ----
  "8200:452": {
    format: "png",
    file: "why-glp1-vial.png",
    description: "Why GLP-1 center vial illustration (ChatGPT Image Mar 12)",
  },

  // ---- Made Here ----
  "8618:724": {
    format: "png",
    file: "madehere-map.png",
    description: "US pharmacy network map (image 33)",
  },

  // ---- Medical Team (mobile carousel layout) ----
  "8731:478": {
    format: "png",
    file: "dr-amber-patel-figma.png",
    description: "Dr. Amber Patel portrait (mobile carousel)",
  },
  "8731:492": {
    format: "png",
    file: "dr-scott-sanderson.png",
    description: "Dr. Scott Sanderson portrait (mobile carousel)",
  },
  "8731:503": {
    format: "png",
    file: "dr-scott-nass.png",
    description: "Dr. Scott Nass portrait (mobile carousel)",
  },

  // ---- Compliance Badges (new v6 row below Medical Team) ----
  "8731:511": {
    format: "png",
    file: "badge-board-cert.png",
    description: "Board-Certified Physicians badge (v6 compliance row)",
  },
  "8731:513": {
    format: "png",
    file: "badge-hipaa.png",
    description: "HIPAA Compliant badge (v6 compliance row)",
  },

  // ---- Mid-page editorial images (NEW v6) ----
  "8776:297": {
    format: "png",
    file: "midpage-image-37.png",
    description: "Mid-page editorial image 37 (331×260, new v6)",
    isNew: true,
  },
  "8776:300": {
    format: "png",
    file: "midpage-image-38.png",
    description: "Mid-page editorial image 38 (330×328, new v6)",
    isNew: true,
  },

  // ---- V6 Footer assets (NEW) ----
  "8782:301": {
    format: "svg",
    file: "footer-heros-wordmark-v6.svg",
    description: "V6 footer top-of-card heros wordmark SVG fill (350×161)",
    isNew: true,
  },
  "8200:520": {
    format: "png",
    file: "footer-image-6-v6.png",
    description: "V6 footer decorative image 6 (115×115 rotated -15deg)",
    isNew: true,
  },
  "8200:380": {
    format: "png",
    file: "footer-image-16-v6.png",
    description: "V6 footer decorative image 16 (100×108)",
    isNew: true,
  },

  // ---- SameMolecules Zepbound competitive-stat overlay (v6) ----
  "8200:346": {
    format: "png",
    file: "samemolecules-zepbound-stat.png",
    description:
      "Zepbound competitive comparison card (rotated -14° in Figma 8200:344 mask group, 327×250)",
    isNew: true,
  },
};

// ---------------------------------------------------------------------------
// 1. Get S3 URLs for a batch of node IDs
// ---------------------------------------------------------------------------
async function getImageUrls(
  nodeIds: string[],
  format: "png" | "svg",
): Promise<Record<string, string>> {
  const ids = nodeIds.join(",");
  const scaleParam = format === "png" ? `&scale=${SCALE}` : "";
  const url = `https://api.figma.com/v1/images/${FILE_KEY}?ids=${ids}&format=${format}${scaleParam}`;

  const res = await fetch(url, {
    headers: { "X-Figma-Token": TOKEN! },
  });

  if (!res.ok) {
    throw new Error(
      `Figma /v1/images failed: ${res.status} ${await res.text()}`,
    );
  }

  const json = (await res.json()) as {
    err: string | null;
    images: Record<string, string | null>;
  };

  if (json.err) {
    throw new Error(`Figma /v1/images returned err: ${json.err}`);
  }

  const result: Record<string, string> = {};
  for (const [id, u] of Object.entries(json.images)) {
    if (u) result[id] = u;
  }
  return result;
}

// ---------------------------------------------------------------------------
// 2. Download bytes from a URL
// ---------------------------------------------------------------------------
async function downloadBytes(url: string): Promise<Buffer> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Download ${url} failed: ${res.status}`);
  const ab = await res.arrayBuffer();
  return Buffer.from(ab);
}

// ---------------------------------------------------------------------------
// 3. SHA-256 of a buffer or file
// ---------------------------------------------------------------------------
function sha256(buf: Buffer): string {
  return crypto.createHash("sha256").update(buf).digest("hex");
}

async function sha256File(p: string): Promise<string | null> {
  if (!fs.existsSync(p)) return null;
  const buf = await fs.promises.readFile(p);
  return sha256(buf);
}

// ---------------------------------------------------------------------------
// 4. Main
// ---------------------------------------------------------------------------
async function main() {
  if (!TOKEN) {
    console.error("FAIL: FIGMA_API_TOKEN not set");
    process.exit(1);
  }
  if (!fs.existsSync(PUBLIC_DIR)) {
    console.error(`FAIL: ${PUBLIC_DIR} does not exist`);
    process.exit(1);
  }

  console.log(`Figma file: ${FILE_KEY}`);
  console.log(`Target dir: ${PUBLIC_DIR}`);
  console.log(`Scale:      ${SCALE}× (PNG)`);
  console.log(`Dry run:    ${DRY_RUN}`);
  console.log("");

  // Group node IDs by format so we can batch the /v1/images requests.
  const byFormat: Record<"png" | "svg", string[]> = { png: [], svg: [] };
  for (const [id, m] of Object.entries(NODE_MAP)) {
    byFormat[m.format].push(id);
  }

  // Fetch URLs in batches
  console.log("Fetching render URLs from Figma...");
  const urlsByNode: Record<string, string> = {};
  for (const fmt of ["png", "svg"] as const) {
    if (byFormat[fmt].length === 0) continue;
    const urls = await getImageUrls(byFormat[fmt], fmt);
    Object.assign(urlsByNode, urls);
    console.log(`  ✓ ${fmt.toUpperCase()}: got ${Object.keys(urls).length} URLs`);
  }
  console.log("");

  // Download + diff each
  console.log("Downloading + diffing...");
  let unchanged = 0;
  let changed = 0;
  let added = 0;
  let missing = 0;

  for (const [id, m] of Object.entries(NODE_MAP)) {
    const url = urlsByNode[id];
    const target = path.join(PUBLIC_DIR, m.file);
    const tag = m.isNew ? "[NEW]" : "[exists]";

    if (!url) {
      console.log(`  ⚠️  ${id} → ${m.file} ${tag}: no URL returned`);
      missing++;
      continue;
    }

    const buf = await downloadBytes(url);
    const newSha = sha256(buf);
    const oldSha = await sha256File(target);

    if (oldSha === null) {
      console.log(`  + ${id} → ${m.file} ${tag}: ADDED (${buf.length} bytes)`);
      if (!DRY_RUN) await fs.promises.writeFile(target, buf);
      added++;
    } else if (oldSha === newSha) {
      console.log(`  = ${id} → ${m.file} ${tag}: unchanged`);
      unchanged++;
    } else {
      console.log(
        `  ~ ${id} → ${m.file} ${tag}: CHANGED (was ${oldSha.slice(0, 8)}, now ${newSha.slice(0, 8)})`,
      );
      if (!DRY_RUN) await fs.promises.writeFile(target, buf);
      changed++;
    }
  }

  console.log("");
  console.log(
    `Summary: ${changed} changed, ${added} added, ${unchanged} unchanged, ${missing} missing-url`,
  );
  if (DRY_RUN) {
    console.log("Dry run — no files written.");
  } else if (changed + added > 0) {
    console.log("");
    console.log(
      "Next: re-run scripts/upload-strapi-wlv5-media.ts to push the refreshed assets to Strapi.",
    );
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
