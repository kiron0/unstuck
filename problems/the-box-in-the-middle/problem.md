---
title: The box in the middle
level: easy
topic: prefix-sums
added: 2026-12-30T20:30:00+06:00
summary: One box splits a row of boxes with sweets. For which boxes do both sides hold the same number of sweets?
time: 1
memory: 256
samples: 2
notes:
  - Box 4 is fair, because 1 + 5 + 3 = 9 and 2 + 7 = 9. No other box works.
  - On both sides of box 2, there is a single box with 4 sweets. The other two boxes leave one friend with less.
hints:
  - Take one box and count both sides. Then take the next one. Which part of the counting do you do again?
  - When you move one box to the right, the left side grows by exactly one box. So the left side needs only one addition.
  - The right side needs no counting at all. It is the total of all boxes without the left side and without the box in the middle.
quiz:
  options: [binary-search, greedy, dynamic-programming]
  tell: >-
    For each place, you need the sum of everything before it and of everything after it. Both follow from a running total.
thinking:
  limits: >-
    There are up to 200,000 boxes. Adding up both sides for each box makes 40,000,000,000 additions. One or two walks along the row are enough.
  slow: >-
    For each box, add all boxes on the left and all boxes on the right. This is fine for a few thousand boxes.
  pattern: >-
    The sums for neighbouring boxes are almost the same. So keep one sum and correct it, instead of starting again.
  build: >-
    Add up all boxes once. Then walk from left to right and keep the sum of the boxes that you have passed. For each box, the right side is the total minus the passed sum minus the box itself. If both sides are equal, count the box. Only then add the box to the passed sum.
  corners: >-
    The first box has nothing on its left side, and the last one has nothing on its right side. They are fair if all other boxes are empty. Empty boxes can make several boxes fair. The sums go up to 200,000,000,000,000, so use 64 bits in C++.
complexity:
  time: O(n)
  space: O(1)
  why: The row is walked twice, and besides the row itself, only a few numbers are stored.
method:
  name: Running total and the rest
  spot:
    - Each place needs a sum before it and a sum after it
    - Neighbouring places have almost the same sums
    - The values do not change
  steps:
    - Add up everything once.
    - Walk from left to right with the sum so far.
    - Get the other side by subtracting.
    - Compare first, and add the item afterwards.
  why: >-
    Before box i is checked, the passed sum holds exactly the boxes 1 to i - 1. This is true at the start, when it is 0, and it stays true because each box is added right after its check. The boxes on the left, the box itself and the boxes on the right make up the total. So the right side is what is left of the total. Each box is compared with the exact sums, so no fair box is missed.
ways:
  - name: Add up both sides each time
    time: O(n²)
    note: Easy and good for testing.
  - name: Two lists of sums
    time: O(n)
    note: One list from the left and one from the right. Useful if you need the sums again later.
  - name: One running total
    time: O(n)
    note: The same idea without the lists.
tips:
  - Decide in which line the current item is added, and keep it there. Adding it too early is the most common mistake.
  - "When three parts make up a whole and you know two of them, the third one is a subtraction."
  - Test with a row where only the first or only the last box is fair. Loops often leave out one of the ends.
twists:
  - change: No box is given away, and you cut between two boxes.
    then: Look for a place where the passed sum is exactly half of the total.
  - change: Three friends share, and two boxes are given away.
    then: Fix the second box, and keep all possible first boxes for the left part in a map by their sums.
  - change: The numbers of sweets change between the questions.
    then: Keep the sums in a tree, so that a change and a sum both take about log n steps.
practice:
  name: Find Pivot Index
  url: https://leetcode.com/problems/find-pivot-index/
bug:
  hints:
    - In the samples, the fair box is never at the end of the row.
    - Try 0, 0 and 5. Which box can be given away here?
  broken: 'for (let i = 0; i < boxes.length - 1; i++) {'
  fixed: 'for (let i = 0; i < boxes.length; i++) {'
  why: The broken line never checks the last box. It has nothing on its right side, so it is fair if all boxes before it are empty.
---
On a table, there are `n` boxes in a row. Each box has some sweets in it, and some boxes may be empty.

Two friends want to share the sweets. They choose one box and give it to their neighbour. One of them takes all boxes to the left of it, and the other one takes all boxes to the right of it. The choice is fair if both of them get the same number of sweets. If there is no box on one side, this friend gets 0 sweets.

How many boxes are a fair choice, and which one is the first of them?

## Input

The first line has `n`. The second line has the numbers of sweets in the `n` boxes from left to right.

## Output

Print two numbers, how many boxes are a fair choice and the place of the first one. The places are numbered from 1. If no box is fair, print `0 0`.

## Limits

- `1 ≤ n ≤ 200,000`
- each box has from `0` to `1,000,000,000` sweets
