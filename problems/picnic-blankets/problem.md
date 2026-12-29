---
title: Picnic blankets
level: medium
topic: dynamic-programming
added: 2026-12-29T05:17:00+06:00
summary: A square blanket must lie on grass only. Count all places and sizes that work, if it may not be too small.
time: 2
memory: 256
samples: 2
notes:
  - There are four squares with side 2, and no larger one fits.
  - Every free cell counts, and there is one square with side 2 in the lower left corner.
hints:
  - Sort all squares by their lower right corner. For one such corner, what does the largest square tell you about the smaller ones?
  - If the largest one has side 5, then the squares with sides 1 to 5 all fit there. So you only need one number for each cell. Can you get it from the cells next to it?
  - A square with side s needs squares with side s - 1 that end above, on the left, and diagonally above on the left. The smallest of these three decides.
quiz:
  options: [heaps, union-find, binary-search]
  tell: >-
    The answer for a cell follows from three neighbours that are already known. That is a table that you fill row by row.
thinking:
  limits: >-
    A field with 1,500 by 1,500 cells has more than two million cells. You can visit each one a few times, but you cannot look through a square for each of them.
  slow: >-
    For each corner and each side, check all cells of the square. The same trees are found again and again, because squares next to each other are almost the same.
  pattern: >-
    Large squares are made of smaller ones that overlap. If you know the largest square that ends at each of the three neighbours, you know everything about the area around the cell. So one number for each cell is enough.
  build: >-
    Go through the field row by row. For a tree, the number is zero. For grass, it is one more than the smallest of the three numbers above, on the left, and diagonally between them. At a cell with number `s`, exactly `s - k + 1` squares have a side of at least `k`, if this is above zero. Add this up.
  corners: >-
    In the first row and the first column, some neighbours are outside, and they count as zero. An extra row and column of zeros avoids special cases. The total can be larger than 32 bits. If you keep only one row, save the diagonal number before you overwrite it.
complexity:
  time: O(n × m)
  space: O(m)
  why: Each cell looks at three numbers, and only the row above is stored.
method:
  name: Largest square that ends here
  spot:
    - You look for squares without a bad cell in a grid
    - You want the largest one, or the number of all
    - Shapes next to each other overlap almost completely
  steps:
    - Describe each square by its lower right corner.
    - Give bad cells a zero.
    - Give all others one more than the smallest of the three neighbours.
    - Take the largest number, or add up how many squares end at each cell.
  why: >-
    A square with side `s` holds a square with side `s - 1` that ends at each of the three neighbours, so the number is at most the smallest one plus one. And if all three have at least `s - 1`, these squares together with the cell itself cover the whole square with side `s`, so it fits. Each square has exactly one lower right corner, so it is counted exactly once.
ways:
  - name: Check each square cell by cell
    time: O(n × m × side³)
    note: Only for very small fields.
  - name: Count trees with a two-dimensional running total
    time: O(n × m × side)
    note: One step for each square, but there can be a billion squares.
  - name: Running totals and binary search for the side
    time: O(n × m × log side)
    note: Works, since smaller squares fit whenever a larger one does.
  - name: The smallest of three neighbours
    time: O(n × m)
    note: Shortest and fastest.
tips:
  - When you count shapes, give each one a single fixed corner. Then nothing is counted twice.
  - Think about which neighbour you could forget, and build a small test where only this one matters.
  - Always ask what a cell must know about the past. Often it is only one number.
twists:
  - change: Only the largest square is wanted
    then: Take the largest number in the table, and square it for the area.
  - change: Rectangles in place of squares
    then: One number is not enough any more. Keep the height of the grass above each cell, and use a stack in each row.
  - change: A blanket may cover at most one tree
    then: Use running totals in two dimensions and a binary search for the largest side at each corner.
practice:
  name: Count Square Submatrices with All Ones
  url: https://leetcode.com/problems/count-square-submatrices-with-all-ones/
bug:
  hints:
    - In the samples, the tree is never alone in the upper left corner of a square.
    - Which cell of a square with side 2 is not covered by the cells above and on the left?
  broken: 'side[j] = field[i][j] === "." ? 1 + Math.min(side[j], left) : 0'
  fixed: 'side[j] = field[i][j] === "." ? 1 + Math.min(side[j], left, diagonal) : 0'
  why: The squares that end above and on the left do not cover the upper left corner. Only the diagonal neighbour knows whether there is a tree.
---
A park is a grid with `n` rows and `m` columns. Each cell is either grass, written as `.`, or it has a tree, written as `#`.

A family wants to put a square blanket on the grass. Its sides lie along the lines of the grid, it covers whole cells, and no tree may be under it. The blanket needs a side of at least `k` cells, so that all of them can sit on it.

Count the possible blankets. Two blankets are different if they have a different size or a different place.

## Input

The first line has `n`, `m` and `k`. Each of the next `n` lines has one row of the park.

## Output

Print the number of possible blankets.

## Limits

- `1 ≤ n, m ≤ 1,500`
- `1 ≤ k ≤ 1,500`
