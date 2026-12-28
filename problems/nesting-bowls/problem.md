---
title: Nesting bowls
level: medium
topic: binary-search
added: 2026-12-28T15:40:00+06:00
summary: Bowls fit into each other when one is wider and taller. Find the largest set that packs into one.
time: 2
memory: 256
samples: 2
notes:
  - The bowl 3 × 4 goes into 6 × 7, and that one goes into 9 × 9.
  - The wider a bowl is here, the flatter it is, so no two fit together.
hints:
  - Two sizes are hard to follow at once. Sort by one of them. What is left to do for the other?
  - After sorting by width, you need the longest run of rising heights, where you may skip bowls. For each length, which last height is the best one to have?
  - Keep the lowest last height for every length. These heights are always sorted, so a binary search finds where each new bowl goes. Sort bowls of equal width from tall to flat, so that they never follow each other.
quiz:
  options: [stacks, two-pointers, bitmask-dp]
  tell: >-
    You want the longest rising chain, and items may be skipped. The best last value for each length forms a sorted list, and a sorted list invites binary search.
thinking:
  limits: >-
    200,000 bowls. Comparing every pair takes 20 billion steps. Sorting is fine, and so is a binary search for each bowl.
  slow: >-
    Sort by width. For each bowl, look at all earlier bowls that are flatter and take the longest chain among them. Most of those chains are useless, because another chain of the same length ends flatter.
  pattern: >-
    Among all chains of one length, only the one with the lowest last height matters. Everything that fits on another chain fits on this one too. When one candidate is at least as good as another in every way, forget the other.
  build: >-
    Let `ends[i]` be the lowest last height of a chain with `i + 1` bowls. A new bowl looks for the first end that is at least as tall and replaces it. If there is none, the longest chain grows by one. The list stays sorted, so each search takes `log n` steps.
  corners: >-
    Two bowls of the same width never fit together. If the flatter one came first, the taller one would wrongly go on top of it. Sorting equal widths from tall to flat prevents this. Equal heights do not fit either, so a bowl replaces an end of the same height.
complexity:
  time: O(n log n)
  space: O(n)
  why: One sort, then one binary search per bowl.
practice:
  name: Increasing Subsequence
  url: https://cses.fi/problemset/task/1145
bug:
  hints:
    - All widths in the samples are different. Try the bowls `2 1` and `2 5`.
    - In which order should two bowls of the same width be looked at?
  broken: bowls.sort((a, b) => a.width - b.width)
  fixed: bowls.sort((a, b) => a.width - b.width || b.height - a.height)
  why: Bowls of the same width keep their input order, so a flat one can come before a taller one. The search only looks at heights and puts them into one chain, although neither fits into the other.
---
A potter packs bowls for a market. A bowl fits into another one only when it is **both narrower and flatter**. Bowls cannot be tilted, and bowls of the same width or the same height never fit into each other.

The potter wants to pack as many bowls as possible into one single bowl, each one inside the next. How many bowls can be in the package, counting the outer one?

## Input

The first line has `n`. Each of the next `n` lines has the width and the height of one bowl.

## Output

Print the largest number of bowls.

## Limits

- `1 ≤ n ≤ 200,000`
- Widths and heights are between `1` and `1,000,000,000`
