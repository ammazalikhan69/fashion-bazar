import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Works for both local dev and Vercel serverless
// In local dev: process.cwd() is the project root
// On Vercel: files are bundled but data/ is included at project root level
export const DATA_DIR = path.resolve(process.cwd(), "server/data");
export const UPLOADS_DIR = path.resolve(process.cwd(), "uploads");

export function readJson<T>(filename: string): T {
  const filepath = path.join(DATA_DIR, filename);
  if (!fs.existsSync(filepath)) {
    throw new Error(`Data file not found: ${filename}`);
  }
  const raw = fs.readFileSync(filepath, "utf-8");
  return JSON.parse(raw) as T;
}

export function writeJson<T>(filename: string, data: T): void {
  const filepath = path.join(DATA_DIR, filename);
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(filepath, JSON.stringify(data, null, 2), "utf-8");
  } catch (err) {
    console.warn("writeJson: filesystem write failed (expected on Vercel):", err);
  }
}

export function ensureDirs(): void {
  const dirs = [
    DATA_DIR,
    UPLOADS_DIR,
    path.join(UPLOADS_DIR, "products"),
    path.join(UPLOADS_DIR, "categories"),
    path.join(UPLOADS_DIR, "banners"),
    path.join(UPLOADS_DIR, "reviews"),
  ];
  for (const dir of dirs) {
    try {
      fs.mkdirSync(dir, { recursive: true });
    } catch {
      // Silently ignore on read-only filesystems (Vercel)
    }
  }
}
