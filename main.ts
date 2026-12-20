// Mom Just Learned to Text: The One-Liner (f98f76f8) — 112 chars / 112 UTF-8 bytes,
// no trailing newline. Measured output sha256:
// 38f91c721146468406314bffe0cc24f0f958ce867c70c40ef2afeafa7d3ff382
import { writeFileSync } from "node:fs";

const line =
  "HELLO?? CAN YOU HEAR ME ON THIS?? YOUR FATHER SAYS I DON'T HAVE TO SHOUT BUT HE'S WRONG ABOUT THE THERMOSTAT TOO";

if ([...line].length !== 112) {
  throw new Error(`entry must be exactly 112 chars, got ${[...line].length}`);
}

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
writeFileSync(out, line, "utf8");
