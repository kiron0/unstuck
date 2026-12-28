---
title: Echoing parrot
level: medium
topic: strings
added: 2026-12-28T15:00:00+06:00
summary: A parrot repeats one phrase until the recording stops. Find the shortest phrase it could be.
time: 2
memory: 256
samples: 2
notes:
  - The phrase `abc` is heard twice, and then its first two letters.
  - No shorter phrase fits, so the parrot said it once.
hints:
  - Suppose the phrase has length `p`. Compare the recording with itself, shifted by `p`. What do you see?
  - The shifted copy matches completely. So the recording begins and ends with the same piece of length `n - p`. A short phrase means a long piece.
  - You need the longest piece that is both a beginning and an end of the string, but not the whole string. The prefix function from the KMP algorithm finds it in one pass.
quiz:
  options: [hashing, two-pointers, dynamic-programming]
  tell: >-
    A repeating string matches itself after a shift. Questions about where a string matches its own beginning are answered by the prefix function.
thinking:
  limits: >-
    Up to 500,000 letters. Testing every phrase length letter by letter could take n² steps, so the comparisons have to help each other.
  slow: >-
    For each length `p`, check that every letter equals the one `p` places earlier. For a string like `aaaa…ab`, each check runs almost to the end before it fails, and the next one starts from nothing.
  pattern: >-
    "Repeats with length `p`" and "begins and ends with the same `n - p` letters" say the same thing. Turning a question about repeats into one about matching ends is the key step.
  build: >-
    Let `k` be the longest such match for the part read so far. If the next letter continues it, `k` grows by one. If not, fall back to the longest match inside the match, and try again. At the end, the answer is `n - k`.
  corners: >-
    One fallback may not be enough, so keep falling back until the letter fits or nothing is left. The phrase may be cut off at the end, so `n` does not have to be a multiple of the answer.
complexity:
  time: O(n)
  space: O(n)
  why: Each letter raises the match by at most one, and every fallback lowers it. So there are at most n fallbacks in total.
method:
  name: The longest match of start and end
  spot:
    - A text repeats, or contains its own beginning
    - You search for a word in a long text
    - After a mismatch, you do not want to start again
  steps:
    - For each place, store the length of the longest piece that is both a start and an end of the text so far, but not all of it.
    - For the next letter, try to make the last match one longer.
    - If the letter does not fit, fall back to the match inside the match, and try again.
    - Use the last value. The shortest period is `n` minus this length.
  why: >-
    Every match for the next place, without its last letter, is a match for the current place. The fallback visits all of these from long to short, so the first one that fits is the longest. And a text has the period `p` exactly when its first `n - p` letters are also its last ones. So the longest match gives the shortest period.
ways:
  - name: Test every period letter by letter
    time: O(n²)
    note: Up to a few thousand letters.
  - name: Compare pieces with a rolling hash
    time: O(n)
    note: Also fast, with a tiny risk of a false match.
  - name: The prefix function
    time: O(n)
    note: Exact, and only a few lines.
tips:
  - Write the values for `aabaaab` by hand once. It makes the fallback clear.
  - Test a text of equal letters with one other letter at the end. It makes the fallback run as often as possible.
  - Building a text letter by letter with slices can be slow. Compare by position.
twists:
  - change: The recording must end with a full phrase
    then: Then `n - k` counts only if it divides `n`. If it does not, the answer is `n`.
  - change: Find a word in a text
    then: Put the word, a sign that appears nowhere, and the text into one line. A match as long as the word is a hit.
  - change: All possible lengths of the phrase
    then: Follow the fallbacks from the last place. Each match length `k` gives the period `n - k`.
practice:
  name: Password
  url: https://codeforces.com/problemset/problem/126/B
  rating: 1700
bug:
  hints:
    - Try `aaab`. Read how the match falls back when a letter does not fit.
    - After one fallback, does the next letter always fit?
  broken: if (k > 0 && heard[i] !== heard[k]) k = match[k - 1]
  fixed: while (k > 0 && heard[i] !== heard[k]) k = match[k - 1]
  why: The shorter match can fail on the same letter too. With `if`, the code tries only one shorter match and may stop at a length that is wrong.
---
A parrot has learned one phrase and says it again and again, without a pause. You recorded it as a string `s` of small letters. The recording starts exactly at the beginning of the phrase, but it may stop in the middle.

Find the shortest length that the phrase could have.

## Input

One line with the string `s`.

## Output

Print the shortest possible length.

## Limits

- `s` has between `1` and `500,000` letters from `a` to `z`
