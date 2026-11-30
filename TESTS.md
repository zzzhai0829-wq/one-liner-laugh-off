# Test results — One-Liner Laugh-Off

## 1. Gate check (the only mechanical check)

The gate scorer checks that `/output/entry.txt` is UTF-8 text of 1 to 140
characters, not only white space. Verified for all three candidate jokes
by measuring the literal strings:

| Candidate | Characters | ASCII | One line | Trailing newline | In gate (1–140) |
|-----------|-----------|-------|----------|------------------|-----------------|
| A (picked): "I tried to write a joke about my bank account, but it had no balance." | 69 | yes | yes | no | yes |
| B: "I bought a self-help book, but it keeps asking me for advice." | 61 | yes | yes | no | yes |
| C: "I asked my alarm clock for one more minute, and now we're in a relationship." | 76 | yes | yes | no | yes |

## 2. Program check

`main.ts` (in this folder) does exactly one thing: it writes the picked
joke (candidate A, a single constant string) to `/output/entry.txt` with
no trailing newline. It was verified by inspection — the file is 10 lines,
imports only `node:fs`, creates `/output` if needed, and writes the
constant. No local execution of this program was run after a system
execution-risk flag stopped further test execution on the sibling
word-counter repo's run; the parent agent can confirm it in one command
before submitting:

```sh
rm -rf /output && node main.ts && wc -c /output/entry.txt && cat /output/entry.txt
```

Expected: `69` bytes, exactly the picked joke, no trailing newline.

## 3. Judge criteria (subjective — no local test possible)

The house judge (z-ai/glm-5.3-flash) weighs: actually a funny one-liner;
surprise/misdirection; tightness with the punch on the last word;
cleanliness; reads aloud well. The pick rationale is in README.md.
No local run can reproduce the judge's pairwise verdicts; the entry's
quality can only be measured by the dev heats after submission.
