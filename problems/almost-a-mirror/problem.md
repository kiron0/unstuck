---
title: Almost a mirror
level: medium
topic: strings
added: 2026-12-28T22:28:00+06:00
summary: Repaint at most one tile, and find the longest stretch of a row that reads the same from both sides.
time: 2
memory: 256
samples: 2
notes:
  - Repaint tile 3 or tile 5, and the whole row reads the same from both sides.
  - Repaint a or c in the first three tiles. Four tiles would need two new colours.
hints:
  - How do you check a single stretch? You compare its first tile with its last one, then you go inwards. Which stretches share these comparisons?
  - Turn the check around and start in the middle. If you know how far a mirror reaches around one centre, all smaller ones with this centre are done too.
  - From each centre, go outwards in both directions at once. Go past the first pair that differs, and stop at the second. A centre is either a tile or the gap between two tiles.
quiz:
  options: [two-pointers, dynamic-programming, hashing]
  tell: >-
    You look for a part of a text that reads the same in both directions. Such parts are called palindromes. Every one has a centre, and there are only about 2n centres.
thinking:
  limits: >-
    5,000 tiles make 12.5 million stretches. You can touch each stretch about once, but you cannot read each one from end to end.
  slow: >-
    For every stretch, compare the tiles from outside to inside and count the pairs that differ. The stretch from 3 to 9 repeats nearly all comparisons of the one from 4 to 8.
  pattern: >-
    Stretches with the same centre lie inside each other. Going from one to the next larger one adds a single pair. So walk outwards from the centre, and each stretch costs one comparison. One wrong pair is allowed, so you carry one small number along.
  build: >-
    Take each tile as a centre, and then each gap between two tiles. Move one finger to the left and one to the right. If their tiles differ, count it. At the second difference, or at the end of the row, stop. The stretch between the fingers is the longest one for this centre.
  corners: >-
    A stretch with an even number of tiles has no middle tile, so do not forget the gaps. The tiles at which you stopped do not belong to the stretch. The earliest of equally long stretches comes first when the centres go from left to right.
complexity:
  time: O(n²)
  space: O(1)
  why: There are about 2n centres, and each walk makes at most n / 2 steps.
method:
  name: Walk out from the centre
  spot:
    - A part of a text reads the same in both directions
    - You want the longest such part, or their number
    - The text has up to a few thousand letters
  steps:
    - Go through all centres, the letters and the gaps between two letters.
    - Move one finger to each side while the pair fits.
    - Read the length from the distance between the fingers.
    - Keep the best one.
  why: >-
    A stretch is a mirror when all its pairs around the centre fit, and a larger one with the same centre contains all pairs of a smaller one. So the number of wrong pairs can only grow on the way out. Where the walk stops, every larger stretch with this centre fails too. And each stretch has exactly one centre, so none is missed.
ways:
  - name: Check every stretch
    time: O(n³)
    note: Up to a few hundred tiles.
  - name: Walk out from each centre
    time: O(n²)
    note: Up to about 10,000 tiles, with no extra memory.
  - name: Rolling hashes and a binary search
    time: O(n log n)
    note: Jump over equal parts, twice for each centre. Works for a million tiles.
tips:
  - Write one function for both kinds of centres, with the two start positions. A tile starts with both fingers on it.
  - After the walk, the length is `right - left - 1`, because both fingers stand outside.
  - Test one letter, two different letters, and a row of equal letters. The last one is also the slowest input.
twists:
  - change: No tile may be repainted
    then: Stop at the first pair that differs. For very long texts, the algorithm of Manacher does it in one pass.
  - change: You may repaint `k` tiles
    then: Stop at pair number `k + 1`. The rest stays.
  - change: You may leave out tiles in between
    then: That is a different question, because the letters are no longer neighbours. Use a table over the first and the last letter.
practice:
  name: Longest Palindromic Substring
  url: https://leetcode.com/problems/longest-palindromic-substring/description/
bug:
  hints:
    - The best stretches in the samples have a tile in the middle. Try `abba`.
    - Which centres does the loop never visit?
  broken: 'for (let right = centre; right <= centre; right++) {'
  fixed: 'for (let right = centre; right <= centre + 1; right++) {'
  why: The broken loop only starts on tiles. A stretch with an even number of tiles has its centre between two tiles, so it is never found.
---
A row of `n` tiles decorates the wall of a station. Each tile has a colour, written as a small letter.

An artist wants to cut one stretch out of the row and put it on a new wall. It should look the same when you read it from the left and from the right. The artist may repaint **at most one** tile of the stretch.

Find the longest stretch that works.

## Input

One line with the colours of the tiles, from left to right.

## Output

Print two numbers: the length of the longest stretch, and the tile at which it starts. Tiles are counted from `1`. If several stretches are equally long, take the earliest.

## Limits

- The row has between `1` and `5,000` tiles
- Every colour is a letter from `a` to `z`
