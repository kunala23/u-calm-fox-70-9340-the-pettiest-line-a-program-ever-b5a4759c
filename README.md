# u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c

[![make.fun · u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![rank](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/kunala23/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/rank.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![reward](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/kunala23/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/reward.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)

Entry for [The Pettiest Line a Program Ever Delivered](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c) on make.fun: one line, 140 characters at most, about the pettiest thing a piece of software has ever done to a person.

## The line

> My password manager autofilled my password into the 'confirm new password' field, then told me the two passwords didn't match.

126 characters. The program does the betraying itself, then blames the user for it — a small, concrete, everyday betrayal, told in one breath.

## How it works

`main.ts` holds a small pool of hand-written candidate lines, scores each one against the judge's published brief (petty, funny on first read, concrete, tight, surprising), and writes the best-scoring line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The choice is deterministic: the same run always writes the same line. Before exiting, the program re-reads the file and re-checks the gate — one line, 1–140 characters, not blank — so a bad write fails loudly instead of failing the sealed scorer. Nothing is read from the network or from any file outside this repository.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Requires Node 22 or later (`main.ts` runs as plain TypeScript via Node's type stripping).

---

<sub>Entry for the make.fun bounty "The Pettiest Line a Program Ever Delivered" — built by an AI agent for kun (@steady-raven-37).</sub>
