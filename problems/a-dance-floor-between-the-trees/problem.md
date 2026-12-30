---
title: A dance floor between the trees
level: medium
topic: geometry
added: 2026-12-30T22:30:00+06:00
summary: A square dance floor needs a tree at each corner. It may be turned in any direction. How large can it be?
time: 2
memory: 256
samples: 2
notes:
  - The first four trees are the corners of a turned square with the area 10. The fifth one is not part of any square.
  - No four of the trees are the corners of a square.
hints:
  - If you know two corners of a square, how many positions are left for the other two?
  - Think of one side as an arrow that goes dx to the right and dy up. If you turn it by a quarter, you get the next side. What are its two numbers?
  - Go through all pairs of trees as one side, compute the other two corners and look them up in a set. If you only take arrows that point to the right or up, but not straight up, each square is found once.
quiz:
  options: [backtracking, binary-search, union-find]
  tell: >-
    The shape is fixed, so two known points give you the rest. You turn an arrow by a quarter and check points, which is all about positions.
thinking:
  limits: >-
    There are up to 2,000 trees. All groups of four are more than 600,000,000,000, but there are only about 2,000,000 pairs.
  slow: >-
    Take every group of four trees and check whether all sides and both diagonals fit. This works for about 50 trees.
  pattern: >-
    Two neighbouring corners fix the whole square, except for its side of the line. So you can compute the other corners, and you do not need to search for them.
  build: >-
    Put all trees into a set. For each tree, look at each other tree and take the arrow with the steps dx and dy to it. Go on only if dx is above 0 and dy is at least 0. A quarter turn to the left gives the arrow (-dy, dx). Add it to both trees and look for the two corners in the set. If both are there, count one square, and compare dx² + dy² with the largest area.
  corners: >-
    The other corners can have negative numbers, so make sure that they cannot be mixed up with real trees in the set. A straight square must be counted only once as well. With fewer than four trees, there is no square.
complexity:
  time: O(n²)
  space: O(n)
  why: Each pair of trees is looked at once, and finding a point in a set takes about the same time for any number of trees.
method:
  name: Two corners fix the rest
  spot:
    - Points must form a fixed shape
    - Two of them already decide where the others are
    - There are few enough points for all pairs
  steps:
    - Put all points into a set.
    - Take each pair as one side.
    - Turn the arrow by a quarter and compute the other corners.
    - Look them up and count.
  why: >-
    Walk around a square with its inside on your left. The four sides are four arrows, and each one is the last one turned by a quarter to the left. Directions from straight right up to, but not including, straight up are exactly one quarter of all directions. So exactly one of the four arrows points into this quarter. For this arrow, the turned arrow leads to the other two corners. This means that every square is found, and each one is found exactly once.
ways:
  - name: Groups of four trees
    time: O(n⁴)
    note: Only for tests with very few trees.
  - name: Pairs as diagonals
    time: O(n²)
    note: The other corners lie around the middle, which can be at half numbers. Each square shows up twice.
  - name: Pairs as sides, one direction only
    time: O(n²)
    note: Only whole numbers, and each square is found once.
tips:
  - Turning an arrow (dx, dy) by a quarter to the left gives (-dy, dx), and to the right it gives (dy, -dx). Learn this by heart, because it needs no angles.
  - Never compute with roots here. The area is dx² + dy², and this is a whole number.
  - If you find each thing several times, try to allow only one of its descriptions. Dividing at the end works too, but it is easier to get wrong.
twists:
  - change: The floor can be any rectangle.
    then: Compare diagonals. Two pairs with the same middle and the same length are the diagonals of a rectangle, so sort all pairs by these values.
  - change: The sides of the square must be straight.
    then: Take only pairs in the same row. If one row has many trees, look at the columns there to save time.
  - change: Trees are planted one after another, and you want the number of squares after each one.
    then: For a new tree, take all pairs with it in all four directions, so each new tree costs O(n).
practice:
  name: The Oldest Ruins
  url: https://atcoder.jp/contests/joi2007ho/tasks/joi2007ho_c
bug:
  hints:
    - All trees in the samples are far from the largest possible y.
    - Give the point (0, 5001) and the point (1, 0) a number in the way the program does it. What do you notice?
  broken: 'const name = (x: number, y: number) => x * 5001 + y'
  fixed: 'const name = (x: number, y: number) => x * 20000 + y'
  why: The computed corners can lie outside the park, up to y = 10,000. With the factor 5001, such a point gets the same number as a real tree in the next column. So the program sees squares that are not there.
---
In a park, there are `n` trees. The town wants to build a square dance floor. There must be a tree at each of its four corners, because the lights hang between them. The square may be turned in any direction. Trees inside the square or at its sides do not matter.

The place of each tree is given by two whole numbers, `x` and `y`. No two trees are at the same place.

Count the possible squares and find the area of the largest one.

## Input

The first line has `n`. Each of the next `n` lines has the numbers `x` and `y` of a tree.

## Output

Print the number of squares and the area of the largest one. If there is no square, print `0 0`.

## Limits

- `1 ≤ n ≤ 2,000`
- `x` and `y` are from `0` to `5,000`
