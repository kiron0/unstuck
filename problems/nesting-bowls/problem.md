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
method:
  name: The best end for each length
  spot:
    - You want the longest rising chain, and items may be skipped
    - Two sizes must both grow
    - '`n` is too large for all pairs'
  steps:
    - Sort by one size. Put equal ones in falling order of the other size.
    - 'Keep a list: for each length, the smallest last value of a chain of this length.'
    - For each new item, find the first value in the list that is not smaller, and replace it. If there is none, add it at the end.
    - The length of the list is the answer.
  why: >-
    A chain that ends lower can be continued by everything that fits on a higher one, so only the lowest end of each length matters. The list always rises, because a chain of length 5 contains one of length 4 with a lower end. So a binary search finds the right place, and only one value changes.
ways:
  - name: Look at every earlier bowl
    time: O(n²)
    note: Up to about 10,000 bowls.
  - name: A tree over the heights
    time: O(n log n)
    note: Also useful when you want to count the chains.
  - name: A list of best ends
    time: O(n log n)
    note: The shortest code.
tips:
  - 'Strictly rising: search for the first value that is at least as large. Equal allowed: search for the first one that is larger.'
  - The list is not a chain itself. Its values can come from different chains.
  - To print a chain, store for each item its length and the item before it.
twists:
  - change: Equal sizes may be nested
    then: Sort equal widths from flat to tall, and search for the first larger value.
  - change: The fewest chains that use up all bowls
    then: This equals the largest group in which no two bowls fit together.
  - change: Bowls may be turned by 90 degrees
    then: Turn each bowl first, so that the smaller size is the width.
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
