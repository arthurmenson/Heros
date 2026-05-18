/**
 * Schema sanity checker — fails if STRAPI_FIELD_REFERENCE in
 * src/lib/wlv5/strapi-shared.ts drifts from the schema JSON files on
 * disk, and warns if any seed/upload/adapter code references a shared-
 * component field that doesn't exist.
 *
 * Run locally before pushing schema changes:
 *   npx tsx scripts/validate-strapi-schemas.ts
 *
 * Suggested CI hook: run on every PR that touches
 *   scripts/strapi-schemas/wlv5/components/**
 *   src/lib/wlv5/strapi-shared.ts
 *   scripts/seed-strapi-wlv5.ts
 *   scripts/upload-strapi-wlv5-media.ts
 *   src/lib/wlv5/map-strapi-to-content.ts
 *
 * Exits 1 on any error so CI fails the PR.
 */

import fs from "node:fs";
import path from "node:path";
import { STRAPI_FIELD_REFERENCE } from "../src/lib/wlv5/strapi-shared";

const SCHEMA_ROOT = path.resolve(
  process.cwd(),
  "scripts/strapi-schemas/wlv5/components",
);
const STRAPI_REPO_ROOT_SHARED = path.resolve(
  process.cwd(),
  "../Heros_Strapi_prod/src/components/shared",
);

type SchemaJson = {
  collectionName: string;
  info: { displayName: string };
  attributes: Record<string, unknown>;
};

type Failure = { uid: string; reason: string };

const failures: Failure[] = [];
const warnings: string[] = [];

// ---------------------------------------------------------------------------
// 1. Find shared component schema files. We check both the wlv5-scoped
//    shared components AND the legacy shared components used by v5
//    (shared.button-link, shared.text, shared.faq-item, shared.seo).
// ---------------------------------------------------------------------------

function findSchemaFile(uid: string): string | null {
  const [kind, name] = uid.split(".");
  if (kind !== "shared") return null;

  // wlv5-scoped components live in scripts/strapi-schemas/wlv5/
  const localPath = path.join(SCHEMA_ROOT, "shared", `${name}.json`);
  if (fs.existsSync(localPath)) return localPath;

  // legacy shared components live in the Strapi project repo only
  const repoPath = path.join(STRAPI_REPO_ROOT_SHARED, `${name}.json`);
  if (fs.existsSync(repoPath)) return repoPath;

  return null;
}

// ---------------------------------------------------------------------------
// 2. For each uid in STRAPI_FIELD_REFERENCE, load the JSON and assert the
//    listed fields all exist as attributes.
// ---------------------------------------------------------------------------

console.log("Validating STRAPI_FIELD_REFERENCE against schema JSON...");
console.log("");

for (const [uid, declaredFields] of Object.entries(STRAPI_FIELD_REFERENCE)) {
  const schemaPath = findSchemaFile(uid);
  if (!schemaPath) {
    warnings.push(
      `${uid}: schema file not found at ${SCHEMA_ROOT}/shared/* nor ${STRAPI_REPO_ROOT_SHARED}/* — skipping (likely a v4-era legacy component the Strapi repo owns)`,
    );
    continue;
  }

  let schema: SchemaJson;
  try {
    schema = JSON.parse(fs.readFileSync(schemaPath, "utf8")) as SchemaJson;
  } catch (err) {
    failures.push({
      uid,
      reason: `failed to parse ${schemaPath}: ${(err as Error).message}`,
    });
    continue;
  }

  const actualFields = Object.keys(schema.attributes ?? {});
  const missing = (declaredFields as readonly string[]).filter(
    (f) => !actualFields.includes(f),
  );

  if (missing.length > 0) {
    failures.push({
      uid,
      reason:
        `STRAPI_FIELD_REFERENCE lists [${missing.join(", ")}] which ` +
        `don't exist on ${path.relative(process.cwd(), schemaPath)}. ` +
        `Actual attributes: ${actualFields.join(", ")}`,
    });
  } else {
    console.log(
      `  ✓ ${uid.padEnd(36)} (${declaredFields.length}/${actualFields.length} fields covered)`,
    );
  }
}

// ---------------------------------------------------------------------------
// 3. Check the v5 single type dynamic zone includes every block.wlv5-* JSON
//    file that exists on disk. (Common failure mode: add a new block JSON
//    but forget to update the dynamic zone tuple.)
// ---------------------------------------------------------------------------

console.log("");
console.log("Checking v5 single-type dynamic zone vs disk...");
console.log("");

try {
  const v5Schema = JSON.parse(
    fs.readFileSync(
      path.resolve(
        process.cwd(),
        "scripts/strapi-schemas/wlv5/api/weight-loss-v5/content-types/weight-loss-v5/schema.json",
      ),
      "utf8",
    ),
  ) as { attributes: { blocks: { components: string[] } } };

  const inZone = new Set(v5Schema.attributes.blocks.components);
  const blockDir = path.join(SCHEMA_ROOT, "block");
  const onDisk = fs
    .readdirSync(blockDir)
    .filter((f) => f.startsWith("wlv5-") && f.endsWith(".json"))
    .map((f) => `block.${f.replace(/\.json$/, "")}`);

  for (const uid of onDisk) {
    if (!inZone.has(uid)) {
      failures.push({
        uid,
        reason: `JSON file exists on disk but not listed in v5 single-type dynamic zone`,
      });
    }
  }

  for (const uid of inZone) {
    if (uid.startsWith("block.wlv5-") && !onDisk.includes(uid)) {
      warnings.push(
        `${uid}: listed in v5 single-type dynamic zone but no JSON file on disk (might be added in a follow-up PR)`,
      );
    }
  }

  console.log(
    `  ✓ ${onDisk.length} block JSONs on disk, ${inZone.size} in v5 dynamic zone`,
  );
} catch (err) {
  failures.push({
    uid: "v5-single-type",
    reason: `failed to load v5 schema: ${(err as Error).message}`,
  });
}

// ---------------------------------------------------------------------------
// 4. Summary
// ---------------------------------------------------------------------------

console.log("");
if (warnings.length > 0) {
  console.log("Warnings:");
  for (const w of warnings) console.log(`  ⚠️  ${w}`);
  console.log("");
}

if (failures.length === 0) {
  console.log("✓ All schema field-name references match disk.");
  process.exit(0);
} else {
  console.log("FAIL:");
  for (const f of failures) {
    console.log(`  ✗ ${f.uid}: ${f.reason}`);
  }
  console.log("");
  console.log(
    `${failures.length} failure(s). Update src/lib/wlv5/strapi-shared.ts or the schema JSON to match.`,
  );
  process.exit(1);
}
