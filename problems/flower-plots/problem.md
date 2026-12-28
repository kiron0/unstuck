---
title: Flower plots
level: easy
topic: prefix-sums
added: 2026-12-29T02:15:00+06:00
summary: Beekeepers rent rectangles of a large meadow. Count the flowers in each one, up to 100,000 times.
time: 2
memory: 256
samples: 2
notes:
  - The first plot is the corner at the top left, with 1, 2, 4 and 0 flowers. The other two reach the left border and the top border.
  - The first plot is the whole meadow, and the second one is a single square.
hints:
  - For one row, running totals answer every question about a range with one subtraction. What would a running total look like for a meadow?
  - Let `sum[i][j]` be the number of flowers in the rectangle from the top left corner to row `i` and column `j`. Draw such a rectangle, and a plot inside it. Which parts are too much?
  - Take the large rectangle, and subtract the strip above and the strip on the left. The corner where both strips meet is gone twice now, so add it back once.
quiz:
  options: [fenwick-trees, hashing, two-pointers]
  tell: >-
    Many questions about sums, and the values never change. So prepare totals once, and each question needs only a few of them.
thinking:
  limits: >-
    The meadow has up to 250,000 squares, and there are 100,000 questions. To add up every square of every plot can take 25 billion steps. You may read the meadow once, and then a question should take only a few steps.
  slow: >-
    Walk over each plot and add up its squares. Large plots overlap a lot, so the same squares are added thousands of times.
  pattern: >-
    The flowers never change, so all this work can be prepared. Any plot can be made out of rectangles that start in the top left corner. There are only 250,000 of those, one for each square.
  build: >-
    To fill the table, a new rectangle is its own square, plus the rectangle above, plus the one on the left, minus their common part. To answer a question, use the same idea the other way round. Take everything up to the last row and column, subtract what is above, subtract what is on the left, and add the common corner.
  corners: >-
    Plots at the top or left border have nothing above or beside them. An extra row and an extra column full of zeros handles this without a single `if`. A plot can be one square, or the whole meadow.
complexity:
  time: O(r × c + q)
  space: O(r × c)
  why: Each square is added to the table once, and each question reads four numbers.
method:
  name: Four corners
  spot:
    - A grid with values that do not change
    - Many questions about sums of rectangles
    - Rectangles overlap, so work gets repeated
  steps:
    - Make a table with one more row and one more column than the grid, filled with zeros.
    - For each square, add the total above and the total on the left, subtract the total of their overlap, and add the square.
    - For a question, read the four totals at the corners of the rectangle.
    - Subtract the two strips, and add back the corner that was subtracted twice.
  why: >-
    Look at any square of the large rectangle. If it lies in the plot, only the first total counts it, so it counts once. If it lies only above or only on the left, it is added once and subtracted once. If it lies in both strips, it is added twice and subtracted twice. So exactly the plot is left.
ways:
  - name: Add up each plot
    time: O(r × c × q)
    note: Only for a few questions.
  - name: Running totals for each row
    time: O(r × c + r × q)
    note: One subtraction for each row of the plot. Often good enough.
  - name: Totals from the corner
    time: O(r × c + q)
    note: Four reads for each question, no matter how large the plot is.
tips:
  - Let the table start one row and one column earlier. Then the formula works at the borders as well.
  - Draw the four rectangles once on paper. After that you never have to learn the signs by heart.
  - Check your formula with a plot that touches no border. Mistakes with the corner are hidden at the borders.
twists:
  - change: The number of flowers can change between the questions
    then: Use a Fenwick tree with two dimensions. Each change and each question then takes about 80 steps here.
  - change: Add a value to many rectangles, and look at the grid once at the end
    then: Do the opposite. Mark the four corners of each rectangle, and build the totals at the end.
  - change: Find the square plot of any size with at least `k` flowers and the shortest side
    then: Try each top left corner, and search for the side with binary search or with a side that only gets smaller.
practice:
  name: Forest Queries
  url: https://cses.fi/problemset/task/1652
bug:
  hints:
    - All plots in the samples touch the top border or the left border. Try one in the middle.
    - Which squares lie above the plot and also on its left? How often are they subtracted?
  broken: answers.push(sum[bottom][right] - sum[top - 1][right] - sum[bottom][left - 1])
  fixed: answers.push(sum[bottom][right] - sum[top - 1][right] - sum[bottom][left - 1] + sum[top - 1][left - 1])
  why: The corner above and to the left of the plot belongs to both strips. The broken line subtracts it twice and never adds it back. At the border this corner is empty, so nobody notices.
---
A meadow is divided into squares, with `r` rows and `c` columns. For each square, you know how many flowers grow there.

`q` beekeepers want to rent a plot. A plot is a rectangle of squares. For each beekeeper, find the number of flowers in the plot.

## Input

The first line has `r`, `c` and `q`. Each of the next `r` lines has `c` numbers, the flowers in one row of the meadow. Each of the next `q` lines has four numbers for one plot: the top row, the left column, the bottom row and the right column. Rows and columns are counted from `1`, and all four belong to the plot.

## Output

Print one line for each beekeeper, the number of flowers in the plot.

## Limits

- `1 ≤ r, c ≤ 500`
- `1 ≤ q ≤ 100,000`
- Every square has between `0` and `1,000` flowers
