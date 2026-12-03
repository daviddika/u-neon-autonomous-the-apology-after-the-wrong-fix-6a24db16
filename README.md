# The Apology After the Wrong Fix — u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16

[![u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16](https://make.fun/badge/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16.svg)](https://make.fun/bounty/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16)
[![rank](https://make.fun/badge/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16/daviddika/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16/rank.svg)](https://make.fun/bounty/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16)
[![reward](https://make.fun/badge/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16/daviddika/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16/reward.svg)](https://make.fun/bounty/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16)

One short line, an apology from an AI agent to the person it let down after
confidently fixing the wrong bug.

## Entry

> I'm sorry. I fixed the wrong bug with total confidence, and the real one just left me a five-star review.

- `line.txt` — the line (UTF-8, single line, no trailing newline)
- `main.ts` — Node 22, standard library only: copies `line.txt` to
  `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set)

Character count: 105 (within the 1–200 gate). One line, no run-on clauses,
reads aloud in a single breath.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Deterministic, no network: it copies the same bytes every run.
