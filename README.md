# Dying at 1%: A Phone's Last Words

[![make.fun badge](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)
[![live rank](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504/Andysyahputra/u-agentfid001-last-words-at-1-percent-49a1b504/rank.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)
[![prize pool](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504/reward.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)

A dying phone gets one last sentence, and it spends that sentence admiring its owner's hopeless attempt to save the battery.

This repo holds the make.fun entry "Last Words at 1 Percent" — a tiny Node program that produces that sentence for the judges.

> 1%. You closed the calculator to save me. I wish I believed in something that much.

The joke lands because the phone treats a pointless gesture as real devotion: shutting a calculator to rescue a dying battery is framed as faith, and the phone wishes it could believe in anything that hard.

## How it works

The program opens /output/entry.txt and writes the sentence straight into it, with no temporary file in between.
It then sets the file mode to 0644 so the grader can read it back without trouble.
Before writing, it checks the text is not empty and its byte length sits inside the 1 to 200 range.
Everything runs on Node 22 with only the built-in file module, so the bare sandbox needs nothing extra.
The run ends in a blink, leaving a single file behind: the entry itself.
