// Migrates the legacy window.prayerData JS dump into one JSON file per year/month.
// Source shape: { [year]: { [monthName]: { [setName]: string[] } } }
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const SRC = process.argv[2]; // path to prayers1.js
const OUT = process.argv[3]; // content/prayers

if (!SRC || !OUT) {
  console.error("usage: node scripts/migrate-prayers.mjs <prayers1.js> <outDir>");
  process.exit(1);
}

const code = fs.readFileSync(SRC, "utf8");
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(code, sandbox);

const data = sandbox.window.prayerData;
if (!data) throw new Error("window.prayerData not found");

let months = 0,
  points = 0;

for (const [year, monthsObj] of Object.entries(data)) {
  for (const [month, sets] of Object.entries(monthsObj)) {
    const out = { year, month, sets: {} };
    for (const [setName, payload] of Object.entries(sets)) {
      if (!Array.isArray(payload)) throw new Error(`unexpected payload at ${year}/${month}/${setName}`);
      out.sets[setName] = payload.map((p) =>
        typeof p === "string" ? { text: p } : { text: p.text, ...(p.scripture ? { scripture: p.scripture } : {}) }
      );
      points += out.sets[setName].length;
    }
    const dir = path.join(OUT, year);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, `${month}.json`), JSON.stringify(out, null, 2) + "\n");
    months++;
  }
}

console.log(`wrote ${months} files, ${points} prayer points`);
