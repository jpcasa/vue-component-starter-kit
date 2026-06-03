import { readdir, readFile } from "node:fs/promises";

const distUrl = new URL("../dist/", import.meta.url);
const files = await readdir(distUrl, { recursive: true });
const searchable = [];

for (const file of files) {
  if (file.endsWith(".html") || file.endsWith(".js") || file.endsWith(".css")) {
    searchable.push(await readFile(new URL(file, distUrl), "utf8"));
  }
}

const output = searchable.join("\n");
const expected = [
  "Vue 3 component starter",
  "Polished SaaS components",
  "Revenue operations",
  "Included components",
];

for (const phrase of expected) {
  if (!output.includes(phrase)) {
    throw new Error(`Missing expected output: ${phrase}`);
  }
}

console.log("Verified generated Vue starter page.");
