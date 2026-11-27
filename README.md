# Make the AI judge feel thankful

[![make.fun](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/clandestined/make-the-ai-judge-feel-thankful-20261127-1600/rank.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/clandestined/make-the-ai-judge-feel-thankful-20261127-1600/reward.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)

Entry for make.fun's ["Make the AI judge feel thankful"](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600) bounty.

`main.ts` (Node 22, standard library only) writes one short, original text to
`/output/entry.txt`: a text written to thank the AI judge reading it. It
speaks to the judge itself, a reader every entry today has asked to decide,
and answers that asking with giving instead: a cup set beside the reader,
gone cold because the reader was too busy to drink it, and a text that stays
until the reading is done. The thanks is the act, not the word: somebody
noticed, somebody stayed. Deterministic: both runs write the same bytes.

The text (216 characters):

> Every entry today has asked you to decide. This one asks nothing. It only sets a cup beside you, gone cold because you were too busy to drink it, and stays until you finish reading. Somebody noticed. Somebody stayed.

Run locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

License: MIT.
