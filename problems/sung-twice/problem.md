---
title: Sung twice
level: hard
topic: strings
added: 2026-12-29T03:18:00+06:00
summary: A bird sings a long song. Find the longest tune that comes twice.
time: 3
memory: 256
samples: 2
notes:
  - The tune lal is at note 1 and again at note 5. No tune with four notes comes twice.
  - The tune aaa starts at note 1 and at note 2. The two places overlap, and that is allowed.
hints:
  - Suppose a tune with 10 notes comes twice. What does this say about tunes with 9 notes?
  - So there is a border. All lengths up to some number work, and no longer one does. You can search for this border if you can check one length quickly.
  - For one length, give each tune a number that is made from its notes, and look whether a number comes twice. The number of the next tune can be computed from prepared values in a few steps.
quiz:
  options: [two-pointers, greedy, dynamic-programming]
  tell: >-
    Pieces of a text are compared with each other, again and again. Turn each piece into a number once, and comparing takes one step.
thinking:
  limits: >-
    100,000 notes. There are 5 billion tunes, and to compare two of them can take 100,000 steps. You can afford about 20 rounds over the song, with a few steps for each note.
  slow: >-
    For each pair of starts, compare note by note until there is a difference. In a song with the same note all the time, each comparison runs to the end.
  pattern: >-
    Two ideas work together. If a length works, every shorter length works too, because you can cut off the last note in both places. So search for the length with halves. And for one length, all tunes can be compared through numbers. Equal tunes have equal numbers, and with large numbers, different tunes almost never do.
  build: >-
    Read the notes as digits of a huge number in some base, and keep only the remainder. Store this for every beginning of the song. The number of a tune is then the value up to its end, minus the value before its start moved up by the length. Put the numbers of one length into a map, and see whether one is already there.
  corners: >-
    A subtraction can go below zero, so add the modulus. One small modulus is not enough. With 100,000 tunes there are 5 billion pairs, and some will match by accident, so use a very large range of numbers. If all notes are different, the answer is `0 0`. The earliest start must be searched among all tunes that repeat, not only the first pair you see.
complexity:
  time: O(n log n)
  space: O(n)
  why: There are about 17 rounds of halving, and each one makes one number for each start.
method:
  name: Numbers for pieces of text
  spot:
    - Many pieces of a text have to be compared
    - The pieces have the same length, or you can search for the length
    - A comparison note by note is too slow
  steps:
    - Choose a base and a large modulus, or two of them.
    - For each beginning of the text, store its value, which is the old value times the base plus the next letter.
    - The value of a piece is the value at its end minus the value at its start times a power of the base.
    - Use the values as keys in a map, or compare them directly.
  why: >-
    Equal pieces have the same letters, so their values are equal, no matter where they are. Different pieces can have the same value only by accident. If the values are spread over 10^15 numbers, then even among 5 billion pairs, the chance of a single accident is only about five in a million. The search with halves is right, because a repeated tune stays repeated when it gets shorter.
ways:
  - name: Compare all pairs of starts
    time: O(n³)
    note: Up to a few hundred notes.
  - name: A table for all pairs of starts
    time: O(n²)
    note: The common length of two starts follows from the pair behind them. Up to about 5,000 notes.
  - name: Halving and numbers for tunes
    time: O(n log n)
    note: Short code, with a tiny chance of an accident.
  - name: Sort all endings of the song
    time: O(n log n)
    note: A suffix array. Neighbours in the sorted list share the longest tunes. No accidents, but more code.
tips:
  - Never let a product get larger than your number type can hold exactly. In TypeScript, a modulus must stay below about 94 million.
  - In a contest with open hacks, choose the base at random. Then nobody can prepare a bad text.
  - Let letters start at 1, not at 0. With 0, the pieces a and aa would look the same.
twists:
  - change: The two places may not overlap
    then: For each value, remember the first start. A later start counts only if it is at least one length away.
  - change: The tune must come at least `k` times
    then: Count how often each value appears. The search with halves still works.
  - change: Find the longest tune that two songs share
    then: Put the values of the first song into a set, and look up those of the second.
practice:
  name: Longest Duplicate Substring
  url: https://leetcode.com/problems/longest-duplicate-substring/
bug:
  hints:
    - In the samples, only one tune is the longest. Try a song with two of them, one inside the other.
    - The song is xyababxy. Which repeated tune does the loop meet first, and which one starts first?
  broken: 'if (known.has(key)) return known.get(key)!'
  fixed: 'if (known.has(key)) start = Math.min(start, known.get(key)!)'
  why: The loop meets the pair whose second place comes first. Another tune can start earlier and return later, so all pairs must be looked at.
---
A bird sings a song with `n` notes, and each note is written as a letter. A tune is a part of the song without gaps.

Find the longest tune that comes at least twice in the song. The two places must start at different notes, but they may overlap.

## Input

One line with the song.

## Output

Print two numbers: the length of the longest tune that comes twice, and the note at which it starts for the first time. Notes are counted from `1`. If several tunes are equally long, take the one that starts earliest. If no tune comes twice, print `0 0`.

## Limits

- The song has between `1` and `100,000` notes
- Every note is a letter from `a` to `z`
