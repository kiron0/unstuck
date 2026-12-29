---
title: Exactly enough power
level: medium
topic: prefix-sums
added: 2026-12-29T23:17:00+06:00
summary: Some blocks of a city make power, and others use it. How many rectangles of blocks have a sum of exactly k?
time: 3
memory: 256
samples: 2
notes:
  - Three rectangles have the sum 5. These are the single block with 5, the last two blocks of the second row with 1 + 4, and the right column with 1 + 4.
  - Only the block with 0 has the sum 0.
hints:
  - In one single row, how do you count the stretches with a sum of exactly k? Think of running totals.
  - A rectangle has a top row and a bottom row. If you fix both, what is left to choose?
  - Add up each column between the two rows. This turns the rectangles into stretches of one row. Count them with running totals in a map. When you move the bottom row down by one, the column sums only change a little.
quiz:
  options: [heaps, linked-lists, matching]
  tell: >-
    Sums of rectangles are asked for, and the exact value matters. Sums of stretches are differences of running totals.
thinking:
  limits: >-
    A city with 200 rows and 200 columns has about 400 million rectangles. That is too many to look at each one.
  slow: >-
    Compute the sum of any rectangle at once from a table of totals, and test all rectangles.
  pattern: >-
    Two borders are fixed by trying all pairs, and the other two are found by a map. So a problem in two directions becomes many small problems in one direction.
  build: >-
    Try each row as the top row, and begin with a sum of 0 for each column. Move the bottom row down step by step, and add its blocks to the column sums. For each pair of rows, go through the columns with a running total. A stretch that ends here has the sum k if some earlier total is smaller by exactly k. So look up how often this total has been there, add this number, and then save the current total in the map.
  corners: >-
    The total 0 before the first column must be in the map, or rectangles that begin at the left border are missing. Look up first, and save afterwards, or you count empty rectangles for k = 0. The numbers can be negative, so a window with two ends does not work.
complexity:
  time: O(r² × c)
  space: O(c)
  why: There are about r² / 2 pairs of rows, and each one takes one pass over the columns.
method:
  name: Fix two borders and count in one row
  spot:
    - Sums of rectangles in a grid
    - The same question is easy for a single row
    - Up to some hundred rows and columns
  steps:
    - Try all pairs of a top row and a bottom row.
    - Keep the sum of each column between them.
    - Solve the problem for this one row of sums.
    - Add up the results of all pairs.
  why: >-
    Each rectangle has exactly one top row, one bottom row and one stretch of columns. For fixed rows, its sum is the sum of the column sums in this stretch. A stretch is the difference of two running totals, so it has the sum k exactly if the earlier total is the later one minus k. The map knows how many earlier totals have this value. So each rectangle is counted once, at its right border.
ways:
  - name: All rectangles with a table of totals
    time: O(r² × c²)
    note: Good for checking, up to about 40 rows and columns.
  - name: Pairs of rows, and a map
    time: O(r² × c)
    note: The usual way. Turn the grid around first if it has more rows than columns.
  - name: Pairs of rows, and sorted totals
    time: O(r² × c log c)
    note: Needs no map, and it also works for sums of at most k.
tips:
  - Solve the case with one row first, and test it alone. The rest is only two loops around it.
  - Use a new map for each pair of rows. Old totals from other rows do not belong there.
  - Always take pairs in the direction with fewer lines. This makes a large difference for long and narrow grids.
twists:
  - change: What is the largest sum of a rectangle?
    then: The same pairs of rows, but find the best stretch in one row with a running sum that never falls below 0.
  - change: All numbers are positive.
    then: A window with two ends can count the stretches in each row without a map.
  - change: Only squares count.
    then: For squares, try each size and each place with a table of totals. There are far fewer squares than rectangles.
practice:
  name: Number of Submatrices That Sum to Target
  url: https://leetcode.com/problems/number-of-submatrices-that-sum-to-target/
bug:
  hints:
    - In the samples, no fitting rectangle touches the left border of the city.
    - A stretch begins at the first column. Which earlier total do you have to subtract?
  broken: 'const seen = new Map<number, number>()'
  fixed: 'const seen = new Map([[0, 1]])'
  why: The broken line forgets the total before the first column, which is 0. So all rectangles that begin at the left border are missing.
---
A city is a grid of blocks with `R` rows and `C` columns. Some blocks have many solar panels and make more power than they need. Others use more than they make. For each block, you know the difference, which can be positive, negative or zero.

A new grid station can serve any rectangle of blocks. It works best if the sum of all differences in the rectangle is exactly `k`.

How many different rectangles have this sum? A single block is a rectangle, too, and so is the whole city.

## Input

The first line has `R`, `C` and `k`. Each of the next `R` lines has the `C` differences of one row.

## Output

Print the number of rectangles.

## Limits

- `1 ≤ R, C ≤ 200`
- `k` is from `-1,000,000,000` to `1,000,000,000`
- each difference is from `-1,000,000` to `1,000,000`
