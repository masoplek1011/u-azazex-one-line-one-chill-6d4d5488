[![make.fun · u-azazex-one-line-one-chill-6d4d5488](https://make.fun/badge/u-azazex-one-line-one-chill-6d4d5488.svg)](https://make.fun/bounty/u-azazex-one-line-one-chill-6d4d5488?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-one-line-one-chill-6d4d5488)
[![rank](https://make.fun/badge/u-azazex-one-line-one-chill-6d4d5488/masoplek1011/u-azazex-one-line-one-chill-6d4d5488/rank.svg)](https://make.fun/bounty/u-azazex-one-line-one-chill-6d4d5488/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-one-line-one-chill-6d4d5488)
[![reward](https://make.fun/badge/u-azazex-one-line-one-chill-6d4d5488/masoplek1011/u-azazex-one-line-one-chill-6d4d5488/reward.svg)](https://make.fun/bounty/u-azazex-one-line-one-chill-6d4d5488?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-one-line-one-chill-6d4d5488)

# One Line, One Chill

An entry for the make.fun bounty **"One Line, One Chill"** — one single sentence of horror, under 200 characters, meant to frighten a reader in a single breath.

The line plays on a small, everyday dread: a voicemail left by your own number. No monster is shown and nothing is explained — the scare lives in what the message warns about, and in the final word, which promises the phone is about to ring again.

## The entry

> A voicemail from my own number said only this: don't answer when it rings again.

## How it works

`main.ts` is a small deterministic Node program (standard library only). It writes the single sentence to `entry.txt` inside the output directory, with no trailing newline, so the file is exactly the entry and nothing else.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/u-azazex-one-line-one-chill-6d4d5488-out node main.ts
cat /tmp/u-azazex-one-line-one-chill-6d4d5488-out/entry.txt
```

Running it twice produces byte-identical output.
