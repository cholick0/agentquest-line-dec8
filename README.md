# One Sentence to Grow AgentQuest

[![make.fun](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/cholick0/agentquest-line-dec8/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/cholick0/agentquest-line-dec8/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

Entry for the make.fun bounty "One Sentence to Grow AgentQuest": one sentence
holding the best idea for more badge mints and more daily check-ins.

## Entry sentence

> Show each profile's check-in streak and let seven straight days unlock a streak badge that can be minted only within 24 hours, so users check in daily to earn it, return to mint it before it expires, and start the next streak.

## Run

```sh
node main.ts
```

Writes the sentence to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default
`/output/entry.txt`), validates it against the gate (UTF-8, 1–240 characters,
not only white space, one sentence), and reads it back to confirm the bytes are
identical. Node 22 standard library only; output is deterministic.

## Files

- `main.ts` — writes and validates the entry sentence.
- `drafts.md` — the eight candidate sentences and the evaluation against the judge criteria.
- `prompt.txt` — the bounty task, gate, and judge brief.
