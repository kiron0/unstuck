---
title: Twin switches
level: hard
topic: tries
added: 2026-12-28T16:15:00+06:00
summary: Two switch panels at most k apart light the lamps where they differ. Find the brightest pair.
time: 2
memory: 256
samples: 2
notes:
  - Panels 5 and 8 are neighbours, and 5 XOR 8 is 13. The pair 3 and 8 is not better.
  - Equal panels leave every lamp dark.
hints:
  - Comparing every panel with `k` others is too slow. For one panel, which partner would be perfect?
  - The highest bit counts more than all lower bits together. So decide bit by bit, from the top, and keep only the panels that can still give the better bit.
  - Store the panels in a tree with one level per bit. Walk down and take the opposite bit whenever some panel is there. Count the panels on each branch, so that you can remove those that are too far away.
quiz:
  options: [hashing, two-pointers, segment-trees]
  tell: >-
    You want the largest XOR, and a high bit beats everything below it. Choosing digit by digit among many numbers with common beginnings is what a trie is for.
thinking:
  limits: >-
    50,000 panels, and `k` can be just as large. All pairs would be more than a billion. The values stay below `2^20`, so 20 steps for each panel are easy.
  slow: >-
    Compare each panel with the `k` before it. Most of these partners are hopeless from the first bit on, but you look at all of them.
  pattern: >-
    With XOR, bits do not influence each other, and a `1` higher up beats any mix of lower bits. So greedy choices are safe, as long as you can ask quickly: does a number with this beginning exist?
  build: >-
    Put numbers into a trie from the highest bit to the lowest. For a new panel, walk down and prefer the opposite bit. Only panels at most `k` places back may be used, so keep a count on every branch, add the new panel and take out the one that has fallen behind.
  corners: >-
    A branch without panels still exists in the tree after you remove the last one. Look at the count, not at whether the branch was ever created. Take out the old panel before you search, not after.
complexity:
  time: O(n × 20)
  space: O(n × 20)
  why: Each panel is added, searched for and removed once, with one step per bit.
practice:
  name: Maximum XOR of Two Numbers in an Array
  url: https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/description/
bug:
  hints:
    - In the samples, the panels that are too far away would not help. Try `1 3 3 2` with `k = 1`.
    - A panel has left the window. Is its branch really gone?
  broken: if (flip) {
  fixed: if (count[flip] > 0) {
  why: Removed panels leave empty branches behind. The broken line still walks into them and pairs the panel with one that is too far away.
---
A long hall has `n` switch panels in a row. The setting of each panel is a number, read as a row of bits. When you connect two panels, a lamp lights up for every bit in which they differ, so the brightness is the XOR of the two numbers.

The cable is short: you can only connect two panels that are at most `k` places apart. Find the highest brightness.

## Input

The first line has `n` and `k`. The second line has the number of each panel, from left to right.

## Output

Print the highest brightness.

## Limits

- `2 ≤ n ≤ 50,000`
- `1 ≤ k < n`
- Every number is between `0` and `1,048,575`
