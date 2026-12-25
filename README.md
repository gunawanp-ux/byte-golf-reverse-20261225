# Byte Golf: Reverse Every Line

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9)

![rank](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9/gunawanp-ux/byte-golf-reverse-20261225/rank.svg)
![reward](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9/gunawanp-ux/byte-golf-reverse-20261225/reward.svg)

Smallest Node 22 program that reverses every line of its input.
`main.ts` is 365 bytes. It reads the one file in `/input`, splits on
LF, reverses each line by Unicode code points (spread iteration, so
astral characters stay whole and combining marks simply change
order), and writes each reversed line plus an LF to `/output`.
Empty input gives an empty output file; a trailing LF starts no
extra line; CR and every other character are ordinary line content.

Run: `node main.ts` with `/input/<id>.in` present; the answer lands
in `/output/<id>.out`.
