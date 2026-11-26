// Gate: the program writes UTF-8 text of 1 to 200 characters, not only
// whitespace, as exactly one sentence, to /output/entry.txt, with no
// trailing newline added beyond the sentence itself.
// Determinism: the output is a fixed string literal, so every run writes
// byte-identical content; no randomness, clock, network, or input is used.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = "One star: your gravity kept stealing my luggage, your weather filed no flight plan, and your traffic laws appear to be suggestions, but the street noodles alone were worth the crash-landing.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
