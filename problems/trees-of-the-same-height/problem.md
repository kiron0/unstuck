---
title: Trees of the same height
level: easy
topic: binary-search
added: 2026-12-31T11:20:00+06:00
summary: Young trees stand in a row, sorted by height. Where does each height begin, and where does it end?
time: 1
memory: 256
samples: 2
notes:
  - The trees 2, 3 and 4 are 5 high. Only the tree 1 is 3 high, and no tree is 6 high.
  - Only the tree 2 is 4 high. No tree is 1 or 7 high.
hints:
  - Halving finds some tree of the right height. But if there are many of them, which one do you get?
  - You could walk to both sides from there, but this is slow if all trees are equal. Instead, look for the border between smaller trees and all others.
  - Write one search that finds the first tree of at least h. This gives the first place. For the last place, search the first tree of at least h + 1, and go one step back.
quiz:
  options: [two-pointers, hashing, prefix-sums]
  tell: >-
    The row is sorted, and each question asks for a border in it. At each border, the answer to a yes or no question changes only once.
thinking:
  limits: >-
    There are up to 200,000 trees and 200,000 questions. Looking at all trees for each question takes up to 40,000,000,000 steps. With halving, each question takes about 36 steps.
  slow: >-
    For each question, walk along the row and note the first and the last tree of this height. This is fine for a few thousand trees.
  pattern: >-
    Do not search for a tree of height h. Search for the place where "smaller than h" turns into "at least h". This place always exists, even if no tree is h high.
  build: >-
    Keep two borders, low and high, so that the answer is always between them. Take the middle. If the tree there is at least h, the answer is there or to the left, so move high to the middle. Otherwise it is to the right, so move low to the place after the middle. When both meet, you have the first tree of at least h. Do the same for h + 1, and step back by one.
  corners: >-
    If all trees are smaller, the border is after the last tree. So high must begin one place after the end, and not at the last tree. If no tree is h high, both searches find the same border, and the last place is before the first one. This is how you notice it.
complexity:
  time: O((n + q) log n)
  space: O(n)
  why: Each question needs two searches, and each one halves the row until one place is left.
method:
  name: Search the border, not the item
  spot:
    - A sorted row
    - Equal items, and you want the first or the last one
    - The item may be missing
  steps:
    - Ask a question whose answer changes once.
    - Keep the border between low and high.
    - Halve until they meet.
    - Use h and h + 1 for both ends.
  why: >-
    At every moment, all trees before low are smaller than h, and all trees from high on are at least h. Both steps keep this true, and each one makes the part between them smaller. When low and high meet, the border is exactly there. As all heights are whole numbers, the trees of height h are those that are at least h but not at least h + 1. So the two borders enclose exactly these trees.
ways:
  - name: Walk along the row
    time: O(n × q)
    note: No tricks. Good for testing.
  - name: Map with the first and last place
    time: O(n + q)
    note: Read the row once and store both places for each height. Even faster here, but it does not help with heights in between.
  - name: Two searches for borders
    time: O((n + q) log n)
    note: Also tells you how many trees are smaller, and needs no extra memory.
tips:
  - Write one search for the first place where something is true, and reuse it. Almost all tasks with halving can be written like this.
  - The number of trees of height h is the difference of the two borders. You do not need the places for this.
  - Test the search with one tree, and with heights below the first and above the last tree.
twists:
  - change: You want the number of trees with a height between a and b.
    then: Take the border for b + 1 minus the border for a.
  - change: Heights are not whole numbers.
    then: Use a second search with "larger than h" in place of "at least h + 1".
  - change: Trees are added to the row between the questions.
    then: Keep the counts in a Fenwick tree over the heights.
practice:
  name: Find First and Last Position of Element in Sorted Array
  url: https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/
bug:
  hints:
    - In the samples, nobody asks for the highest tree or for something even higher.
    - All trees are 4 high, and someone asks for 4. Where should the search for 5 end?
  broken: 'let high = row.length - 1'
  fixed: 'let high = row.length'
  why: If no tree is high enough, the border is after the last tree. The broken line does not allow this place, so the search stops one tree too early.
---
A nursery sells young trees. Its `n` trees stand in one long row, sorted by height from the smallest to the highest. Many trees have the same height. The places in the row have the numbers 1 to `n`.

Customers ask for trees of an exact height. For each question, tell them the first and the last place with a tree of this height.

## Input

The first line has `n` and `q`, the number of questions. The second line has the heights of the `n` trees in order. The third line has the `q` heights that customers ask for.

## Output

For each question, print the first and the last place on its own line. If there is no tree of this height, print `none`.

## Limits

- `1 ≤ n, q ≤ 200,000`
- all heights are from `1` to `1,000,000,000`
