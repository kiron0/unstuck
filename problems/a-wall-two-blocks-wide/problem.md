---
title: A wall two blocks wide
level: medium
topic: dynamic-programming
added: 2027-01-01T19:10:00+06:00
summary: A wall has width 2 and height n. In how many ways can you build it from blocks of any size?
time: 1
memory: 256
samples: 2
notes:
  - For height 1, take one block of width 2 or two blocks of width 1. For height 2, there are 8 walls. For height 3, there are 34.
  - There are 650 different walls of height 5.
hints:
  - Look at the top row of a finished wall. It has either one wide piece or two narrow pieces. Why is this all you need to know for the next row?
  - Suppose the top row is one wide piece. A new row can start new blocks, or the wide block can get one row higher. Count all possibilities for the new row.
  - Now suppose the top row has two narrow pieces. Each of them can grow or stop on its own. How many new rows are there, and how many of them are wide?
quiz:
  options: [fast-powers, greedy, backtracking]
  tell: >-
    The wall grows row by row, and only the shape of the last row matters. Two counts are enough to go from one height to the next.
thinking:
  limits: >-
    The height can be 1,000,000, and there can be 100,000 questions. The counts are gigantic, so nothing can be listed. One pass over all heights answers all questions.
  slow: >-
    Fill the wall with blocks in all possible ways, always at the first free place, and count them.
  pattern: >-
    Everything below the last row has no influence on what comes next. So all walls with the same kind of last row can be counted together.
  build: >-
    Keep two counts for each height: walls with a wide top and walls with a split top. On a wide top, the next row is wide in 2 ways (the block grows or a new one starts) and split in 1 way. On a split top, the next row is split in 4 ways (each side grows or starts anew) and wide in 1 way. Start with 1 and 1 for height 1. Add both counts for the answer. Compute all heights up to the largest question first.
  corners: >-
    The questions come in any order, so prepare up to the largest one. Take the remainder after each step, or the numbers get too large. A wall and its mirror image count as two walls if they look different.
complexity:
  time: O(h + t)
  space: O(h)
  why: Here h is the largest height and t the number of questions. Each height takes a few steps, and each question is one look.
method:
  name: Count by the shape of the last row
  spot:
    - Something grows row by row
    - The last row has only a few shapes
    - The number of ways is asked
  steps:
    - List the possible shapes of the last row.
    - For each shape, count the rows that can follow.
    - Keep one count for each shape.
    - Go up row by row with remainders.
  why: >-
    Take any wall and remove its top row. A smaller wall is left, and the removed row tells whether its pieces belonged to blocks from below or were new. So each wall of height n + 1 comes from exactly one wall of height n with exactly one choice for the new row. Therefore the choices can simply be counted. Which choices exist depends only on the shape of the old top row. A wide piece can only grow as a wide piece, and a narrow one only as a narrow piece. That is why two counts are enough.
ways:
  - name: Fill the wall in all ways
    time: O(number of walls)
    note: Only for about five rows. Good for testing.
  - name: Two counts for each height
    time: O(h)
    note: Very short, and it answers all questions at once.
  - name: Powers of a small table
    time: O(t × log(h))
    note: Write the step as a table with 2 rows and 2 columns. Good if the height is gigantic.
tips:
  - Find out what the future needs to know about the past. Here it is only whether the top is split.
  - Check your rule by hand for height 2, before you write any code.
  - If many questions ask about the same row of numbers, compute the row once for the largest one.
twists:
  - change: The wall is three blocks wide.
    then: The top row now has four shapes. Make a small table of how many rows lead from each shape to each other one.
  - change: The height can be 1,000,000,000,000,000,000.
    then: Use fast powers of the small table.
  - change: No block may be higher than 3 rows.
    then: Also remember how high the blocks at the top already are. There are only a few such cases.
practice:
  name: Counting Towers
  url: https://cses.fi/problemset/task/2413
bug:
  hints:
    - In the samples, the largest height is asked last.
    - Ask for height 4 first and for height 2 after it. How many heights does the broken code prepare?
  broken: 'const top = heights[heights.length - 1]'
  fixed: 'const top = heights.reduce((most, height) => Math.max(most, height))'
  why: The questions can come in any order. The broken line prepares only the heights up to the last question, so a larger one before it has no answer.
---
You build a wall that is exactly 2 units wide and `n` units high. You have as many blocks as you want. Each block is a rectangle whose width and height are whole numbers, and blocks of every size are there. They must fill the wall completely, without gaps and without lying over each other.

Two walls are different if they do not look the same from the front. So a wall and its mirror image can be two different walls.

Answer `t` questions. In each one, a height is given, and you must find the number of different walls. The numbers are large, so print the remainder after dividing by `1,000,000,007`.

## Input

The first line has `t`. Each of the next `t` lines has one height `n`.

## Output

Print `t` lines, the answer to each question.

## Limits

- `1 ≤ t ≤ 100,000`
- `1 ≤ n ≤ 1,000,000`
