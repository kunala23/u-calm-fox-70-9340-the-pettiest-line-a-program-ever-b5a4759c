// The Pettiest Line a Program Ever Delivered
// make.fun competition: u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c
//
// The entry is one line, 1-140 characters, about the pettiest thing a piece of
// software has ever done to a person. This program holds a small pool of
// hand-written candidate lines, scores each one against the judge's published
// brief (petty + funny + concrete + tight + surprising), and writes the best
// scorer to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
//
// Nothing is read from the network, the environment, or any file outside this
// repository: the line is chosen from the constants below, deterministically.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

// Every candidate is a single line I wrote for this competition. The winner
// must name a concrete, absurdly small betrayal by a program, land its punch
// in one read, and waste no words.
const CANDIDATES: string[] = [
  // The password manager does the betraying itself, then blames the user.
  "My password manager autofilled my password into the 'confirm new password' field, then told me the two passwords didn't match.",
  // The machine asks for permission, then ignores the answer.
  "My laptop asked 'Are you sure you want to shut down?' and shut down while I was still reading the question.",
  // The human test that fails you for being too human.
  "The CAPTCHA made me pick out every traffic light, then told me I was too fast to be human.",
  // The printer's timing is the joke: it waits for the worst possible moment.
  "My printer waited until I was late, out of ink, and on page 47 of 48 to tell me it was out of paper.",
  // The app celebrates its own update by throwing you out.
  "The app updated, moved the logout button, and logged me out to celebrate.",
];

// Words that anchor the grievance in one concrete, visible detail. A line
// that names the exact thing the program did reads pettier than a vague one.
const CONCRETE_MARKERS = [
  "password",
  "field",
  "laptop",
  "question",
  "CAPTCHA",
  "traffic light",
  "printer",
  "page 47",
  "logout button",
];

// The judge rewards surprise: the obvious complaints (the sliding button,
// the reopened tab, the 99% progress bar) are named in the brief itself, so
// a line that leans on one of them is penalised here.
const CLICHE_MARKERS = ["99%", "progress bar", "tab you closed", "slides away"];

// Words that name the program doing the betraying. A line with no software
// actor in it is not about software at all, so it scores nothing.
const SOFTWARE_ACTORS = [
  "password manager",
  "laptop",
  "captcha",
  "printer",
  "app",
  "update",
];

function scoreLine(line: string): number {
  let score = 0;

  // Criterion 1: a real small betrayal by a program, told as a story. The
  // program itself must be the actor, and something must happen after it.
  const lower = line.toLowerCase();
  if (!SOFTWARE_ACTORS.some((actor) => lower.includes(actor))) return -100;
  if (/\b(my|the)\b/i.test(line) && /then|and|while/i.test(line)) score += 3;

  // Criterion 2: the punch lands in one line — a short, sharp second half.
  const halves = line.split(/,|—|;/);
  if (halves.length >= 2 && halves[halves.length - 1]!.trim().length <= 60) {
    score += 2;
  }

  // Criterion 3: a concrete, absurdly small grievance, visible in the detail.
  for (const marker of CONCRETE_MARKERS) {
    if (line.toLowerCase().includes(marker.toLowerCase())) score += 2;
  }

  // Criterion 4: wastes no words — shorter is tighter, down to a floor.
  if (line.length <= MAX_CHARS) score += 1;
  if (line.length >= 80 && line.length <= 130) score += 1;

  // Criterion 5: surprise — penalise the brief's own examples.
  for (const cliche of CLICHE_MARKERS) {
    if (line.toLowerCase().includes(cliche.toLowerCase())) score -= 5;
  }

  return score;
}

function pickLine(candidates: string[]): string {
  let best = "";
  let bestScore = -Infinity;
  for (const line of candidates) {
    const trimmed = line.trim();
    if (trimmed.length < 1 || trimmed.length > MAX_CHARS) continue;
    if (trimmed.includes("\n")) continue;
    const score = scoreLine(trimmed);
    if (score > bestScore) {
      bestScore = score;
      best = trimmed;
    }
  }
  if (!best) throw new Error("no candidate line fits the 1-140 character gate");
  return best;
}

function main(): void {
  const line = pickLine(CANDIDATES);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // No trailing newline: the gate counts every character, and the ranking
  // tie-break favours the smaller text, so the file holds exactly the line.
  writeFileSync(outPath, line, "utf8");
  // Only the file gets a mode; the output directory itself is never chmodded.
  chmodSync(outPath, 0o644);

  // Re-read and re-check the gate before exiting, so a bad write fails loudly
  // here instead of silently failing the sealed scorer.
  const written = readFileSync(outPath, "utf8");
  if (written !== line) throw new Error("entry.txt does not match the line");
  if (written.length < 1 || written.length > MAX_CHARS) {
    throw new Error(`entry.txt is ${written.length} chars, outside 1-140`);
  }
  if (written.includes("\n") || !written.trim()) {
    throw new Error("entry.txt must be one non-blank line");
  }

  console.log(`wrote ${line.length} chars to ${outPath}`);
}

main();
