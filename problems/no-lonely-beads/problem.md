---
title: No lonely beads
level: medium
topic: strings
added: 2026-12-31T22:23:00+06:00
summary: Cut out the longest piece of a string of beads in which each kind of bead appears at least k times.
time: 3
memory: 256
samples: 2
notes:
  - The piece aabbbaab has a and b four times each. A longer piece would have a c or a d in it, and there are too few of them.
  - No kind of bead appears three times.
hints:
  - Look at the whole string first. Suppose that some kind of bead appears less than k times in it. What does this mean for every piece?
  - No good piece can hold such a bead. So where can you cut the string without losing anything?
  - Cut at all beads of this kind. Each part that is left is the same task again, only shorter, and with one kind less. If a part has no rare kind, the whole part is good.
quiz:
  options: [two-pointers, backtracking, hashing]
  tell: >-
    A bead that is too rare in a text can be in no good part of it. So it splits the text into independent pieces, and each of them is the same task with fewer letters.
thinking:
  limits: >-
    The string has up to 200,000 beads, so you cannot look at all pieces. There are only 26 kinds. If each round of cutting removes one kind, there are at most 26 rounds with one walk over all beads.
  slow: >-
    For each start, walk to the right, count the kinds, and check after each bead if all counts are fine. This takes n² steps and works for some thousand beads.
  pattern: >-
    Usually, a moving window needs a rule that only gets better or only gets worse when it grows. Here, a new bead can break a good piece, and more beads can repair it. So look for something that is certain, namely the beads that can never be used.
  build: >-
    Count the beads of a part. If each kind that appears is there at least k times, the part is good, and its length is a candidate. Otherwise take one kind that is too rare, cut the part at all beads of this kind, and handle each piece in the same way. The answer is the largest candidate, or 0.
  corners: >-
    The pieces between two cuts can be empty, and an empty piece has the length 0. If k is 1, the whole string is good. After a cut, kinds that were frequent before can be rare in the pieces, so count again.
complexity:
  time: O(26 × n)
  space: O(26 × n)
  why: Each cut removes one kind from its part for good. So there are at most 26 levels of parts, and the parts of one level together have at most n beads.
method:
  name: Cut at what can never be used
  spot:
    - The longest stretch with a rule for all its letters
    - Growing can both break and repair the rule
    - There are only a few kinds of letters
  steps:
    - Count the letters of the part.
    - Find a letter that is too rare.
    - Cut at each of its places.
    - Repeat for each piece, and keep the longest good one.
  why: >-
    If a kind appears less than k times in a part, it appears less than k times in each piece of this part. So a good piece must not have any bead of this kind, and it lies completely between two of these beads. No good piece gets lost when you cut there. If no kind is too rare, the part itself is good, and it is longer than each of its pieces, so nothing inside has to be checked. Each cut leaves pieces without this kind, so with 26 kinds, a bead is looked at in at most 26 rounds.
ways:
  - name: All pieces
    time: O(n²)
    note: Fix the start, and let the end grow. Good for testing.
  - name: Window with a fixed number of kinds
    time: O(26 × n)
    note: For each number from 1 to 26, move a window that has at most this many kinds. Then the rule has only one direction again. Among these windows, take the ones in which all kinds are frequent enough.
  - name: Cut at rare kinds
    time: O(26 × n)
    note: Very short, and in practice there are only a few levels.
tips:
  - If you cannot build a good piece step by step, look for things that no good piece can have, and cut there.
  - Splitting is safe only if no solution can lie across the cut. Say this sentence to yourself before you write the code.
  - A part that is not longer than the best result so far does not have to be looked at.
twists:
  - change: Each kind may appear at most k times.
    then: Now a longer piece can only be worse. Use an ordinary moving window.
  - change: The beads have numbers up to 1,000,000,000 in place of letters.
    then: There can be many levels. Look for rare beads from both ends of the part at the same time, so that each cut costs only as much as the shorter piece.
  - change: The beads are on a closed ring.
    then: If some kind is too rare, cut the ring at one of these beads, and it is a string again. Otherwise the whole ring is good.
practice:
  name: Longest Substring with At Least K Repeating Characters
  url: https://leetcode.com/problems/longest-substring-with-at-least-k-repeating-characters/
bug:
  hints:
    - In the samples, no kind of bead appears exactly k times in an important part.
    - The string is aa, and k is 2. Is the bead a rare here?
  broken: 'const rare = [...counts.keys()].find((bead) => counts.get(bead)! <= k)'
  fixed: 'const rare = [...counts.keys()].find((bead) => counts.get(bead)! < k)'
  why: A kind that appears exactly k times is frequent enough. The broken line cuts there too and loses good pieces.
---
You have a long string with `n` beads. There are up to 26 kinds of beads, and each kind is written as a letter.

You want to cut out one piece for a necklace. You do not like it if some kind of bead looks lonely. So each kind of bead that is in the piece must be there at least `k` times. Kinds that are not in the piece at all do not matter.

How long can the piece be?

## Input

The first line has `n` and `k`. The second line has `n` small letters from `a` to `z`, the beads from left to right.

## Output

Print the length of the longest good piece, or `0` if there is none.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ k ≤ n`
