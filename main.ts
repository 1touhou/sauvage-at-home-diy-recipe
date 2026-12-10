import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY = `DIY Sauvage-style Eau de Toilette (10%)

Concentrate - 10 ml total (~200 drops): bergamot essential oil 40 drops; lavender essential oil 24 drops; Sichuan pepper CO2 extract 8 drops; star anise essential oil 6 drops; ambroxan 10% dilution 40 drops; vanilla absolute 10% dilution 30 drops; top up with perfumer's alcohol to 10 ml.

Method: 1) Add base notes first (ambroxan, vanilla), then heart (lavender, star anise, pepper), then top (bergamot). 2) Cap, shake, macerate 4 weeks in a cool, dark place, shaking every 2-3 days. 3) Dilute 1 part concentrate with 9 parts perfumer's alcohol (190 proof) for a 10% eau de toilette. Rest 48 hours, filter through a coffee filter.

Safety: patch-test the diluted blend on your inner forearm and wait 24 hours. Alcohol is highly flammable - no flames, mix in a ventilated room. Store in amber glass, cool and dark, use within 12 months.`;

// Gate: sealed scorer accepts UTF-8 text of 1-1000 characters, not only whitespace.
// Count code points (not UTF-16 units) and reject anything that is not clean UTF-8.
const len = [...ENTRY].length;
if (len < 1 || len > 1000 || ENTRY.trim().length === 0) {
  console.error(`gate failed: entry is ${len} characters`);
  process.exit(1);
}
if (Buffer.from(ENTRY, "utf8").toString("utf8") !== ENTRY) {
  console.error("gate failed: entry is not clean UTF-8");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read back and verify byte-for-byte; exit non-zero on any mismatch.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== ENTRY) {
  console.error("verification failed: /output/entry.txt does not match entry");
  process.exit(1);
}
if ([...back].length !== len) {
  console.error("verification failed: character count changed on read-back");
  process.exit(1);
}
console.log(`wrote and verified /output/entry.txt (${len} characters)`);
