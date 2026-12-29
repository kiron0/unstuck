---
title: Greenhouse pipes
level: hard
topic: matching
added: 2026-12-29T08:16:00+06:00
summary: Dry plants stand in a grid, and one pipe waters a whole row or column. Find the smallest number of pipes.
time: 2
memory: 256
samples: 2
notes:
  - One pipe along the second row waters three plants, and one along the last column waters the other two.
  - Two plants in different rows and columns need two pipes.
hints:
  - Each dry plant needs a pipe in its row or in its column. Draw the rows on one side and the columns on the other. What is a plant in this picture?
  - A plant is a line between a row and a column. You need the fewest points so that every line has at least one of its ends chosen. Now find some plants that surely need different pipes.
  - Plants that share no row and no column each need a pipe of their own. So a matching with k lines needs at least k pipes. König's theorem says that k pipes are always enough for the largest matching.
quiz:
  options: [greedy, dynamic-programming, prefix-sums]
  tell: >-
    Each plant connects one row with one column, so there are two sides. Covering all connections with few points and pairing many points are two views of the same question.
thinking:
  limits: >-
    300 rows and 300 columns. There are 2^300 ways to choose rows, but only 90,000 cells, so a method that goes through all cells once for each row is fine.
  slow: >-
    Choose a set of rows, and then use a pipe for each column that still has a dry plant. This is right for up to about 20 rows. Always taking the line with the most dry plants is fast, but it can be wrong.
  pattern: >-
    The smallest number is hard to find directly, because every choice depends on the others. So look for a proof that you cannot do better. Plants without a common row or column are such a proof. And here, the best proof and the best choice always have the same size.
  build: >-
    Find the largest matching between rows and columns. Take the rows one by one. For each one, look for a column with a dry plant that is still free. If a column is taken, ask its row to move to another column, and so on. If this works, the matching has grown by one. The size at the end is the answer.
  corners: >-
    Without dry plants, no pipe is needed. For each new row, forget which columns have been asked before. In the same search, do not ask a column twice, or the search may run in circles. The grid does not have to be a square.
complexity:
  time: O(n² × m)
  space: O(n × m)
  why: For each of the n rows, one search looks at each cell of the grid at most once.
method:
  name: Smallest cover by largest matching
  spot:
    - Every item connects one thing on the left with one on the right
    - You choose things so that every item is touched
    - You want to choose as few as possible
  steps:
    - Draw the two sides and a line for each item.
    - Compute the largest matching.
    - Its size is the size of the smallest cover.
  why: >-
    The lines of a matching share no ends, so each one needs its own chosen point, and no cover can be smaller. For the other direction, start at all rows without a partner, and walk along any line to a column and along matching lines back to a row. Choose the rows that you do not reach and the columns that you do reach. Every plant is then covered. And each chosen point has a partner, never two on the same matching line. So there are exactly as many as the matching has lines.
ways:
  - name: Choose all sets of rows
    time: O(2^n × m)
    note: Up to about 20 rows. A good test.
  - name: Always the line with the most dry plants
    time: O((n + m) × n × m)
    note: Wrong. It can take a full line that is not needed later.
  - name: Largest matching by asking around
    time: O(n² × m)
    note: The method of Kuhn. About 15 lines.
  - name: Matching with levels
    time: O(n × m × √n)
    note: The method of Hopcroft and Karp, for thousands of rows.
tips:
  - Rows and columns are two sides of a graph. This picture solves many grid problems.
  - When the smallest choice is hard, look for the largest set of things that cannot share.
  - The same idea with prices on the rows and columns is a cheapest cut in a network.
twists:
  - change: Which pipes should be used?
    then: Start at the rows without a partner and walk as in the proof. Take the rows that were not reached and the columns that were.
  - change: Each pipe has its own price
    then: Connect a source to the rows and the columns to a sink with the prices as limits. The largest flow is the lowest price.
  - change: The largest number of plants, so that no two share a row or a column
    then: That is the matching itself. The number is the same.
practice:
  name: Coin Grid
  url: https://cses.fi/problemset/task/1709
bug:
  hints:
    - In the samples, each row finds a free column at once, or none at all.
    - A column is already taken. Could the row that has it use another one?
  broken: 'if (partner[column] >= 0) continue'
  fixed: 'if (partner[column] >= 0 && !place(partner[column])) continue'
  why: The broken line gives up on every taken column. But the row that holds it may be able to move, and then both rows get a column.
---
In a greenhouse, the plants stand in a grid with `n` rows and `m` columns. Some of them are dry, written as `#`. The others are fine, written as `.`.

You can lay a pipe along a whole row or along a whole column. A pipe waters every plant in its line. It does no harm if a plant gets water twice, or if it was not dry.

What is the smallest number of pipes that waters all dry plants?

## Input

The first line has `n` and `m`. Each of the next `n` lines has one row of the greenhouse.

## Output

Print the smallest number of pipes.

## Limits

- `1 ≤ n, m ≤ 300`
