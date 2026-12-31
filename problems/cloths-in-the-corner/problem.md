---
title: Cloths in the corner
level: medium
topic: fenwick-trees
added: 2026-12-31T08:20:00+06:00
summary: Many cloths lie on a table, all pushed into the same corner. How many of them cover a certain spot?
time: 2
memory: 256
samples: 2
notes:
  - The spot at 5, 1 is covered by the cloths 6 × 2 and 9 × 1. The spot at 2, 3 is only covered by the cloth 4 × 5.
  - The spot lies exactly on the edge of the first cloth, and this counts.
hints:
  - When does a cloth cover the spot x, y? How many conditions are there?
  - Its width must be at least x, and its depth at least y. If only the first condition existed, sorting would be enough. How can you deal with both?
  - Go through the spots from the largest x to the smallest. Before each one, add all cloths that are wide enough. Then only the depth is left, and you need the number of added cloths with a depth of at least y. Keep them in a structure that counts by depth.
quiz:
  options: [binary-search, prefix-sums, geometry]
  tell: >-
    There are two conditions of the kind at least. Sorting takes care of one of them, and a counting structure of the other.
thinking:
  limits: >-
    There are up to 100,000 cloths and 100,000 spots. Checking each pair takes 10,000,000,000 steps. A question should take about 20 steps.
  slow: >-
    For each spot, go through all cloths and check both conditions. This is fine for a few thousand of them.
  pattern: >-
    The questions can be answered in any order. If you take them by x from large to small, the set of cloths that are wide enough only grows. So nothing has to be removed.
  build: >-
    Sort the cloths by width, from large to small. Sort the spots by x in the same way, but remember their places in the input. Use a Fenwick tree with one place for each depth. For each spot, first add all cloths with a width of at least x. Then the answer is the number of added cloths minus the number of those with a depth of less than y. At the end, print the answers in the order of the input.
  corners: >-
    A spot on the edge is covered, so equal numbers fit. Several cloths can have the same size, and all of them count. Do not print the answers in the sorted order.
complexity:
  time: O((n + q) log n)
  space: O(n + d)
  why: Here d is the largest depth. Sorting takes n log n steps, and each cloth and each question needs about 20 steps in the tree.
method:
  name: Sort by one condition, count by the other
  spot:
    - Two conditions with at least or at most
    - All questions are known before
    - Only counts are wanted
  steps:
    - Sort the things and the questions by the first value.
    - Add everything that fulfils the first condition.
    - Count by the second value in a tree.
    - Put the answers back into the old order.
  why: >-
    When a spot is handled, all cloths with a width of at least x have been added, because the cloths are sorted by width. No other cloth is in the tree, because earlier spots had an x that was at least as large. So the first condition holds for exactly the cloths in the tree. Among these, the ones that are too short are those with a depth from 1 to y - 1, and the tree counts them. All the others cover the spot.
ways:
  - name: Check each pair
    time: O(n × q)
    note: Two loops. Good for testing.
  - name: One sorted list for each depth
    time: O(n log n + q × d × log n)
    note: If there are only about 100 different depths, search in each list by halving.
  - name: Sorted order and Fenwick tree
    time: O((n + q) log n)
    note: Works for large widths and depths.
tips:
  - If all questions are known, you may answer them in the order that suits you best. Remember where each one came from.
  - To count things of at least y, take the total minus those below y. Then the usual tree for sums from the beginning is enough.
  - If the depths are very large numbers, replace them by their places in the sorted list.
twists:
  - change: The answers are needed at once, before the next question comes.
    then: Keep a version of the tree after each added cloth (persistent tree), or a tree of sorted lists.
  - change: Each cloth lies anywhere on the table.
    then: Now a cloth begins at some x and ends at another one. Move a line from left to right, and add and remove stretches.
  - change: There is a third condition, like the age of the cloth.
    then: Sort by the first value, split the list in halves for the second one, and use the tree for the third.
practice:
  name: Count Number of Rectangles Containing Each Point
  url: https://leetcode.com/problems/count-number-of-rectangles-containing-each-point/
bug:
  hints:
    - In the samples, the spots are already sorted from the largest x to the smallest.
    - In which order are the answers computed? In which order should they be printed?
  broken: 'answers.push(next - below(y - 1))'
  fixed: 'answers[place] = next - below(y - 1)'
  why: The broken line collects the answers in the order in which the spots are handled. But the spots were sorted before, so each answer must go back to the place of its question.
---
A shop shows its tablecloths on one very large table. Each cloth is a rectangle, and all of them are pushed into the same corner of the table. So each cloth begins at the corner and reaches `w` centimetres to the right and `d` centimetres to the back.

Customers point at spots on the table. A spot is `x` centimetres to the right of the corner and `y` centimetres to the back. How many cloths lie there on top of each other? A cloth also covers the spots on its edges.

## Input

The first line has `n`, the number of cloths, and `q`, the number of spots. Each of the next `n` lines has the numbers `w` and `d` of a cloth. Each of the next `q` lines has the numbers `x` and `y` of a spot.

## Output

For each spot, print the number of cloths that cover it, each on its own line.

## Limits

- `1 ≤ n, q ≤ 100,000`
- `w`, `d`, `x` and `y` are from `1` to `1,000,000`
