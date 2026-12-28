---
title: Closed crossings
level: hard
topic: number-theory
added: 2026-12-28T21:55:00+06:00
summary: Count the shortest ways across a city full of streets when some of the crossings are closed.
time: 2
memory: 256
samples: 2
notes:
  - There are 6 ways in a 3 by 3 city, and 4 of them pass the crossing in the middle.
  - The two closed crossings cut off the start.
hints:
  - Forget the closed crossings for a moment. Every way has a fixed number of steps down. How many ways are there to choose which steps these are?
  - Now count the ways that hit a closed crossing. One way can hit several of them. How do you avoid counting it more than once?
  - Sort each bad way under the **first** closed crossing that it hits. For each closed crossing, count the ways that get there without touching an earlier one. Subtract what goes through the earlier ones.
quiz:
  options: [dynamic-programming, fast-powers, prefix-sums]
  tell: >-
    The grid is too large to walk through, but a formula counts the ways between any two points. It needs large factorials modulo a prime, and dividing there means multiplying by an inverse.
thinking:
  limits: >-
    The city can have 100,000 rows and 100,000 columns, so 10 billion crossings. But at most 1,000 of them are closed. All pairs of closed crossings are only half a million.
  slow: >-
    Go through the grid and add the ways from above and from the left. That is perfect for a small city. Here, nearly all of the grid is empty, and nothing interesting happens there.
  pattern: >-
    Between two points without obstacles, the number of ways is a binomial coefficient. So only the special points matter. To count each bad way once, give it to the first closed crossing on it.
  build: >-
    Sort the closed crossings from top to bottom and from left to right, and add the goal at the end. For each one, start with all ways from the start. For every earlier one above and to the left, subtract its own count times the ways from there to here. The value of the goal is the answer.
  corners: >-
    Within a row, the crossing on the left must be handled first. Prepare the factorials and their inverses once. A subtraction can go below zero, so bring the result back into the range. In JavaScript, two such numbers multiplied are too large for exact numbers, so split one of them.
complexity:
  time: O(h + w + n²)
  space: O(h + w + n)
  why: The factorials take one pass, and each pair of closed crossings takes one formula.
practice:
  name: Grid 2
  url: https://atcoder.jp/contests/dp/tasks/dp_y
bug:
  hints:
    - Each row in the samples has at most one closed crossing. Try two in the same row, with the right one first in the input.
    - Which closed crossings must be finished before you handle this one?
  broken: closed.sort((one, other) => one[0] - other[0])
  fixed: closed.sort((one, other) => one[0] - other[0] || one[1] - other[1])
  why: Sorted only by row, two crossings in the same row keep the order of the input. If the right one comes first, the ways through the left one are never subtracted from it.
---
A city has `h` streets from west to east and `w` streets from north to south. They meet in `h × w` crossings. You start at the top left crossing, in row `1` and column `1`. You want to get to the bottom right crossing, in row `h` and column `w`.

You only walk down or to the right. `n` crossings are closed, and you cannot pass them. Count the different ways, modulo `1,000,000,007`.

## Input

The first line has `h`, `w` and `n`. Each of the next `n` lines has `r` and `c`, the row and the column of a closed crossing.

## Output

Print the number of ways, modulo `1,000,000,007`.

## Limits

- `2 ≤ h, w ≤ 100,000`
- `1 ≤ n ≤ 1,000`
- All closed crossings are different, and the start and the goal are open
