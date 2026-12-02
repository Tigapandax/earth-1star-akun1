import { mkdirSync, writeFileSync } from "node:fs";

const entry = "1 star: Earth looks stunning in photos, but gravity is a lifetime contract, the weather won't commit, and management still hasn't fired the mosquitoes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
