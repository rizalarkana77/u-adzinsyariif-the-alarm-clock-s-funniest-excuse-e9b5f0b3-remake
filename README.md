# The Alarm Clock's Funniest Excuse — remake entry

[![make.fun](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![Rank](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/rizalarkana77/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3-remake/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![Reward](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/rizalarkana77/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3-remake/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)

A fresh take for the make.fun bounty
[The Alarm Clock's Funniest Excuse](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3).

## What the clock says

> Sorry I stayed silent at 6am. You unplugged me at midnight for 'ambience'.

74 characters. The gag is an alibi, not a tantrum: the clock apologizes
first, then points out that its silence was purchased the night before.
Somebody wanted a quiet, moody bedroom at midnight and a punctual
wake-up at six, and only one of those wishes can survive contact with a
power cord. The quoted word does the heavy lifting — it turns a dead
alarm into a lifestyle choice the owner made and then forgot.

## Running it

```sh
MAKEFUN_OUTPUT_DIR=output node main.ts
cat output/entry.txt
```

The program checks the sentence against the entry gate before writing
(length, printable ASCII, single line, trimmed), writes it to
`entry.txt` with no trailing newline, reads the file back, and confirms
the bytes match. Three consecutive runs produce identical output.

## License

MIT. See [LICENSE](LICENSE).
