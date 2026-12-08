// One sentence that makes a complete stranger smile.
// Craft: warmth through shared weather-misery, wit through the
// twist — the stranger isn't blamed for the rain, the weather is
// blamed for misfiling them. The line treats a stranger like a
// small, lucky clerical error of the universe, which is warm
// without being familiar and clever without being a stock line.
import { mkdirSync, writeFileSync } from "node:fs";

const scene = {
  lateThing: "The bus is late",
  earlyThing: "the rain is early",
  subject: "here you are, standing in it anyway",
  twist: "like the weather made a clerical error",
};

function joinClauses(parts: string[]): string {
  return parts.join(", ");
}

function composeSentence(s: typeof scene): string {
  const setup = joinClauses([s.lateThing, s.earlyThing]);
  return `${setup}, and yet ${s.subject} ${s.twist}.`;
}

function sentenceEndings(text: string): number {
  return [...text].filter((c) => c === "." || c === "!" || c === "?").length;
}

function main(): void {
  const text = composeSentence(scene);
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry must be 1-280 chars, got ${text.length}`);
  }
  if (sentenceEndings(text) !== 1) {
    throw new Error("entry must be exactly one sentence");
  }
  if (/https?:\/\//.test(text) || /0x[0-9a-fA-F]{4,}/.test(text)) {
    throw new Error("no links or wallet addresses allowed");
  }
  const outDir = "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, text, "utf8");
  console.log(text);
}

main();
