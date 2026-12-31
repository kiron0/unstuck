---
title: Bricks under the ramp
level: hard
topic: number-theory
added: 2026-12-31T21:24:00+06:00
summary: A ramp rises evenly over up to a billion columns. How many whole bricks fit under it in total?
time: 3
memory: 256
samples: 2
notes:
  - The heights are 1/5, 4/5, 7/5, 10/5 and 13/5. So the columns have 0, 0, 1, 2 and 2 bricks.
  - The first ramp is flat and lower than one brick. The second one has the heights 2/3, 4/3, 6/3 and 8/3, with 0, 1, 2 and 2 bricks.
hints:
  - If the ramp rises by exactly 2 bricks in each column, you do not need a loop. What can you do with the whole part of the slope?
  - Take the whole parts of the slope and of the start away, and count them with a formula. Now the ramp rises by less than one brick in each column. Which direction would be better for counting the rest?
  - Count the bricks row by row and not column by column. There are fewer rows than columns. The number of bricks in a row again follows a straight line, with a and m swapped. So it is the same task with smaller numbers, like in the algorithm of Euclid.
quiz:
  options: [prefix-sums, geometry, binary-search]
  tell: >-
    Rounded values along a straight line are summed up over a huge range. Taking away whole parts and swapping the two directions makes the numbers small as fast as the algorithm of Euclid does.
thinking:
  limits: >-
    A ramp can have 1,000,000,000 columns, and there are up to 10,000 ramps. So you cannot go through the columns. A method that cuts the numbers like Euclid needs about 40 steps for each ramp.
  slow: >-
    Go through all columns, compute the height of each one, round it down, and add it up.
  pattern: >-
    Whole parts are easy, because they form a triangle and a rectangle. After that, the ramp is flatter than one brick for each column, so it has fewer rows than columns. If you turn the picture, it becomes a steep ramp with whole parts again.
  build: >-
    Repeat these steps. If a is at least m, add the triangle with n × (n - 1) / 2 times the quotient, and keep the remainder of a. If b is at least m, add n times the quotient, and keep the remainder of b. Now compute a × n + b, the height at the far end. If it is less than m, no brick is left, and you are done. Otherwise the number of rows is this height divided by m, rounded down. Go on with this as the new n, with the remainder as the new b, and with a and m swapped.
  corners: >-
    The numbers a × n can have 18 digits, so TypeScript needs its type for long integers. The start b counts for all n columns, and not only once. The columns are numbered from 0, so the last height that counts is the one at n - 1.
complexity:
  time: O(log m)
  space: O(1)
  why: The pair a and m changes like in the algorithm of Euclid, so each two rounds halve the larger number at least once.
method:
  name: Take whole parts, then swap directions
  spot:
    - A sum of rounded values of a straight line
    - The range is far too long for a loop
    - Grid points under a line are counted
  steps:
    - Add the whole part of the slope as a triangle.
    - Add the whole part of the start as a rectangle.
    - Count what is left row by row.
    - Swap the two numbers and repeat.
  why: >-
    Adding a whole number to each height adds the same number to each rounded height, so the first two steps are exact. After them, a and b are both less than m. Look at the point at column n, just behind the last one. Its height is a × n + b divided by m, with a whole part r and a rest. There are r rows of bricks, since the last columns can be no higher. Now go through the picture from this corner backwards, from the top row down and from the right to the left. In each row, the number of columns in which the ramp is above the row is again a straight line, rounded down. Its slope is m divided by a, because the ramp needs m / a columns to rise by one brick, and its start is the rest divided by a. So the sum over the rows is the same task with r, a, m and the rest.
ways:
  - name: Column by column
    time: O(n)
    note: Exactly as in the story. Good for testing.
  - name: Repeat after m columns
    time: O(m)
    note: The rounded parts repeat after m columns, so one block and a formula are enough. This is only useful for small m.
  - name: Area and points on the border
    time: O(log m)
    note: If the line goes through grid points, the theorem of Pick helps. In general it does not, because the end of the ramp is not a grid point.
  - name: Whole parts and swapping
    time: O(log m)
    note: Five lines in a loop, and it works for every line.
tips:
  - When you count points in a picture, try both directions. Often one of them has far fewer lines.
  - If a method keeps a remainder and swaps two numbers, it is as fast as the algorithm of Euclid.
  - This sum also counts remainders. The sum of (a × i + b) modulo m is the sum of all values minus m times this sum.
twists:
  - change: You want the sum only for the columns from l to r.
    then: Compute the sum for r + 1 columns, and subtract the one for l columns.
  - change: How many of the values (a × i) modulo m are at most k?
    then: Write "at most k" as the difference of two rounded values. This gives two such sums.
  - change: You need the sum of the squares of the rounded values.
    then: The same swapping works, but you have to carry three sums along at the same time.
practice:
  name: Floor Sum
  url: https://atcoder.jp/contests/practice2/tasks/practice2_c
bug:
  hints:
    - In the samples, the start b is less than m in every round, or there is only one column.
    - After the swap, the start can be larger than the new m. For how many columns does its whole part count?
  broken: 'total += b / m'
  fixed: 'total += n * (b / m)'
  why: The start lifts the ramp in every column. So its whole part has to be added once for each of the n columns.
---
For a skate park, long ramps are built, and the space below them is filled with bricks. A ramp has `n` columns with the numbers from `0` to `n - 1`. Each column is as wide as one brick.

The ramp rises evenly. In column `i`, there is room for a height of `(a × i + b) / m` bricks. Only whole bricks are used, so this number is rounded down.

How many bricks are needed for the whole ramp? There are `t` ramps, and some of them are gigantic.

## Input

The first line has `t`. Each of the next `t` lines has `n`, `m`, `a` and `b` for one ramp.

## Output

For each ramp, print the number of bricks on its own line.

## Limits

- `1 ≤ t ≤ 10,000`
- `1 ≤ n, m ≤ 1,000,000,000`
- `0 ≤ a, b < m`
