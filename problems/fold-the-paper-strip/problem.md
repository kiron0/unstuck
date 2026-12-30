---
title: Fold the paper strip
level: hard
topic: strings
added: 2026-12-30T12:20:00+06:00
summary: Cut out a part of a paper strip that folds onto itself. How long can it be, and how many parts work?
time: 2
memory: 256
samples: 2
notes:
  - The part abba starts at place 1. If you fold it in the middle, the b meets the b and the a meets the a. The other parts that work are the six single letters, bb and aca.
  - Only the single letters work, and the first one starts at place 1.
hints:
  - A part that works has a middle. This is a letter or the gap between two letters. How would you find the longest part for each middle?
  - Growing to both sides from each middle is right, but slow if there are many equal letters. If you already know a long part that works, what does its left half tell you about its right half?
  - The right half is a mirror of the left half. So a middle in the right half has at least the same part as its mirror image in the left half, but only as far as the long part reaches. From there, you go on by comparing letters. Each new letter is then compared only once.
quiz:
  options: [heaps, greedy, matching]
  tell: >-
    Everything is about parts of a text that read the same forwards and backwards. The structure of the text itself saves the work.
thinking:
  limits: >-
    With 500,000 letters, there can be 125 billion parts that work. You cannot even look at each of them, so you must count many at once.
  slow: >-
    From each middle, grow as long as the letters are equal. For a strip with only one letter, that takes about n × n / 2 steps.
  pattern: >-
    For each middle, the parts that work lie inside each other. So one number for each middle is enough, the length of its longest part. And a long part that is already known gives many of these numbers for free.
  build: >-
    Put a sign between all letters and at both ends. Now each middle is a place, and you do not need two cases. Keep the part that reaches farthest to the right. For a place inside it, look at the mirror place and take over its length, but at most up to the border. Then compare further letters outside. If the new part reaches farther, keep it. A length of 5 stands for three parts, those with 5, 3 and 1 letters. So add half of the length, rounded up.
  corners: >-
    Without the limit at the border, you believe in letters that were never compared. The number of parts can be larger than a normal integer. If several longest parts exist, the first one counts, so only replace it by a longer one.
complexity:
  time: O(n)
  space: O(n)
  why: Each successful comparison moves the right border by one place, and it never goes back. All other work is a fixed number of steps for each place.
method:
  name: Reuse the mirror image
  spot:
    - Parts of a text that read the same from both sides
    - The text is long
    - All middles matter and not only one
  steps:
    - Put signs between the letters.
    - Keep the known part with the farthest right end.
    - Copy the length from the mirror place, up to the border.
    - Grow further by comparing letters.
  why: >-
    Let a known part have its middle at m and its right end at e. The letters on both sides of m are mirror images. Take a place i inside the part and its mirror place. If the part around the mirror place lies fully inside the known part, the same letters stand around i, so its length can be copied. If it reaches the border or goes beyond it, only the letters up to the border are known, and from there you must compare. Each equal pair beyond the border moves e to the right. As e can only move n times or so, all comparisons together take linear time.
ways:
  - name: Grow from each middle
    time: O(n²)
    note: Good for some thousand letters, and fast for texts with few repeats.
  - name: Binary search with fingerprints
    time: O(n log n)
    note: Compare a part with its reverse by fingerprints. This idea is easier to find on your own.
  - name: Reuse the mirror image
    time: O(n)
    note: Known as the algorithm of Manacher. It is short, and nothing is left to luck.
tips:
  - Draw the strip abab with signs between the letters and fill in the lengths by hand. Then the limit at the border becomes clear.
  - With the signs added, the length you find is exactly the number of letters in the part, without the signs.
  - If you only need to know whether one given part works, compare its two ends and go inwards.
twists:
  - change: Letters are added at the right end, and you need the number of parts each time.
    then: Use a tree in which each node stands for one part that works. Each new letter adds at most one node.
  - change: One pair of letters may be different.
    then: From each middle, jump to the first difference with fingerprints, skip it, and jump once more.
  - change: Cut the whole strip into as few parts as possible that all work.
    then: Use a table over the beginnings of the strip, where the last part decides.
practice:
  name: Longest Palindrome
  url: https://cses.fi/problemset/task/1111
bug:
  hints:
    - In the samples, copying from the mirror place never goes beyond the border.
    - Look at the strip abab. The part aba is known. What does the first a tell you about the second one, and what not?
  broken: 'let length = i < end ? lengths[2 * middle - i] : 0'
  fixed: 'let length = i < end ? Math.min(end - i, lengths[2 * middle - i]) : 0'
  why: The broken line copies the whole length, even if it goes beyond the known part. Nobody has compared the letters there yet.
---
You have a long strip of paper with `n` letters on it. You want to cut out one part and fold it in the middle, so that the two halves lie on each other. The part works if each letter then meets an equal letter. The fold can be between two letters. It can also go through a letter, and this letter then only meets itself.

What is the longest part that works? And how many parts work in total?

Two parts are different if they start or end at different places, even if their letters are the same.

## Input

One line with the letters of the strip.

## Output

Print the place where the longest part starts, its length, and the number of all parts that work. Places are counted from `1`. If there are several longest parts, take the one that starts first.

## Limits

- `1 ≤ n ≤ 500,000`
- all letters are small, from `a` to `z`
