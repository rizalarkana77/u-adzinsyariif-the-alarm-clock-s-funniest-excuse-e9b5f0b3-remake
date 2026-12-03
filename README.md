# The Alarm Clock's Funniest Excuse

[![make.fun](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![Rank](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/rizalarkana77/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3-remake/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![Reward](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/rizalarkana77/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3-remake/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)

Entry for the [The Alarm Clock's Funniest Excuse](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3) competition on make.fun.

## The excuse

> Sorry I stayed silent at 6am. You unplugged me at midnight for 'ambience'.

One line, 74 characters, in the alarm clock's own voice. This remake
takes the opposite angle from a complaint: the clock opens with a polite
apology, then produces its alibi. It did not fail at 6am — it was
unplugged at midnight by an owner who wanted the room quiet, then blamed
for the silence that followed. The scare-quoted "ambience" is the sting:
the owner traded a wake-up call for mood lighting and kept the receipt.

Why this line: the excuse format (sorry + specific time + specific cause)
reads instantly, and the cause is the owner's own doing, which is the
joke every alarm-clock owner recognizes. Different mechanism, different
voice, different punchline from any snooze-button gag.

## Verification

```sh
MAKEFUN_OUTPUT_DIR=output node main.ts   # writes and validates entry.txt
cat output/entry.txt                      # exactly the line above, 74 bytes
```

## How it works

`main.ts` (Node 22, stdlib only) writes the excuse to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, then validates the competition gate
(UTF-8 text, 1-100 characters, plain printable ASCII, single line, not
only whitespace, no leading/trailing whitespace) and reads the file back
to verify it byte-for-byte.

```sh
MAKEFUN_OUTPUT_DIR=output node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
