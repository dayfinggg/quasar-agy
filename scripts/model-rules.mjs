import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

let input = {};
try {
  const raw = fs.readFileSync(0, "utf8").trim();
  if (raw) input = JSON.parse(raw);
} catch {
  process.stdout.write("{}");
  process.exit(0);
}

const model = String(input.modelName || "").toLowerCase();
if (!model) {
  process.stdout.write("{}");
  process.exit(0);
}

const layoutPath = path.join(root, "prompt", "layout.json");
if (!fs.existsSync(layoutPath)) {
  process.stdout.write("{}");
  process.exit(0);
}

const layout = JSON.parse(fs.readFileSync(layoutPath, "utf8"));
const blocks = Array.isArray(layout.models) ? layout.models : [];
const matched = blocks.filter(
  (block) =>
    Array.isArray(block.match) &&
    block.match.some((token) => model.includes(String(token).toLowerCase()))
);

if (matched.length === 0) {
  process.stdout.write("{}");
  process.exit(0);
}

const parts = matched
  .map((block) => fs.readFileSync(path.join(root, "prompt", block.file), "utf8").trim())
  .filter(Boolean);

if (parts.length === 0) {
  process.stdout.write("{}");
  process.exit(0);
}

process.stdout.write(
  JSON.stringify({
    injectSteps: [
      {
        systemMessage: {
          systemMessage: parts.join("\n\n"),
        },
      },
    ],
  })
);
