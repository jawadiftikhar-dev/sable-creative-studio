import { existsSync } from "node:fs";
import { copyFile, readdir, rename, rm } from "node:fs/promises";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const apiDir = path.join(root, "src", "app", "api");
const backupDir = path.join(root, ".pages-api-backup");

if (!existsSync(apiDir)) {
  console.error("Could not find src/app/api to prepare the static Pages build.");
  process.exit(1);
}

if (existsSync(backupDir)) {
  console.error(
    "A previous .pages-api-backup exists. Restore or remove it before running the Pages build.",
  );
  process.exit(1);
}

let restored = false;

async function flattenPayloadDirectory(rootDirectory, directory, joinedName) {
  let copied = 0;
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      copied += await flattenPayloadDirectory(
        rootDirectory,
        path.join(directory, entry.name),
        `${joinedName}.${entry.name}`,
      );
    } else if (entry.isFile() && entry.name.endsWith(".txt")) {
      await copyFile(
        path.join(directory, entry.name),
        path.join(rootDirectory, `${joinedName}.${entry.name}`),
      );
      copied += 1;
    }
  }
  return copied;
}

async function flattenRscPayloads(directory) {
  let copied = 0;
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isDirectory() || entry.name === "_next") continue;
    const fullPath = path.join(directory, entry.name);

    if (entry.name.startsWith("__next.")) {
      copied += await flattenPayloadDirectory(directory, fullPath, entry.name);
      continue;
    }

    copied += await flattenRscPayloads(fullPath);
  }
  return copied;
}

try {
  // Remove stale build/type artifacts so the static route tree is generated cleanly.
  await rm(path.join(root, ".next"), { recursive: true, force: true });
  await rm(path.join(root, "out"), { recursive: true, force: true });
  await rename(apiDir, backupDir);
  console.log("• API routes temporarily moved for the static export");

  const result = spawnSync(process.execPath, [path.join("node_modules", "next", "dist", "bin", "next"), "build"], {
    cwd: root,
    stdio: "inherit",
    env: {
      ...process.env,
      PAGES_EXPORT: "true",
      PAGES_BASE_PATH: process.env.PAGES_BASE_PATH ?? "/sable-creative-studio",
      NEXT_PUBLIC_BASE_PATH: process.env.PAGES_BASE_PATH ?? "/sable-creative-studio",
      NEXT_PUBLIC_STATIC_EXPORT: "true",
      NEXT_PUBLIC_SITE_URL:
        process.env.NEXT_PUBLIC_SITE_URL ??
        "https://jawadiftikhar-dev.github.io/sable-creative-studio",
    },
  });

  if (result.status !== 0) {
    process.exitCode = result.status ?? 1;
  } else {
    const flattened = await flattenRscPayloads(path.join(root, "out"));
    console.log(`• Flattened ${flattened} RSC prefetch payloads for static hosting`);
    console.log("• Static GitHub Pages export written to ./out");
  }
} finally {
  if (!restored && existsSync(backupDir)) {
    await rename(backupDir, apiDir);
    restored = true;
    console.log("• API routes restored");
  }
}
