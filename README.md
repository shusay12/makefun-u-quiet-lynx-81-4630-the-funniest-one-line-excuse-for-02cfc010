[![u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010.svg)](https://make.fun/c/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010)
[![rank](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010/shusay12/makefun-u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010/rank.svg)](https://make.fun/c/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010)
[![reward](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010/shusay12/makefun-u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010/reward.svg)](https://make.fun/c/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010)

# The Funniest One-Line Excuse for Being Late

A tiny deterministic program for the make.fun bounty
"The Funniest One-Line Excuse for Being Late" (u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010).
Running `main.ts` (TypeScript, zero dependencies, no network) writes one
line — a funny excuse for being late — to `/output/entry.txt`. It runs
identically every time.

## Run

```sh
node --experimental-strip-types main.ts
cat /output/entry.txt
```

## Entry

> I got stuck behind a learner driver doing 12 mph and, out of respect, refused to overtake him for six miles.

One line, 108 characters (109 bytes in the file including the single trailing
newline). The program asserts the entry is 1–120 characters and a single
line before writing it.

## Layout

- `main.ts` — the entry program
- `run1/entry.txt`, `run2/entry.txt` — two local runs, byte-identical
