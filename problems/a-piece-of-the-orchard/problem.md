---
title: A piece of the orchard
level: medium
topic: geometry
added: 2026-12-29T21:17:00+06:00
summary: Trees stand at every crossing of a square grid. A fence runs from tree to tree. How many trees are inside it?
time: 1
memory: 256
samples: 2
notes:
  - The fence is a square with sides of 3 metres. 4 trees are inside, and 12 trees stand along the fence.
  - Only the three corners are on the fence, and there is no tree inside.
hints:
  - Draw some small shapes on squared paper. For each one, write down the area, the trees inside and the trees on the fence. Do you see a rule?
  - The area is the trees inside plus half of the trees on the fence, minus 1. So if you know the area and the trees on the fence, you are done.
  - A side that goes dx to the right and dy up meets as many trees as the greatest common divisor of both numbers, if you count only one of its ends. For the area, add up the cross products of neighbouring corners.
quiz:
  options: [heaps, dynamic-programming, tries]
  tell: >-
    A shape with straight sides lies on a grid, and points must be counted. The coordinates are too large to look at each point.
thinking:
  limits: >-
    The orchard can be 200,000 metres wide and high. That makes 40 billion trees, so you cannot test each one.
  slow: >-
    Go through all trees in the rectangle around the fence, and test for each one if it is inside.
  pattern: >-
    The area is easy to compute, and so are the points on straight sides. The theorem of Pick connects both with the points inside. So the hard question becomes two easy ones.
  build: >-
    Go around the fence. For each side, add x1 × y2 - x2 × y1 to a sum, and add the greatest common divisor of the two differences to the number of trees on the fence. In the end, the sum is twice the area, with a minus if the corners were given clockwise. The number of trees inside is (twice the area - trees on the fence + 2) / 2.
  corners: >-
    The last corner is connected to the first one. The corners can be given in both directions, so remove the sign of the area. The differences can be negative or 0, so take them without a sign for the divisor. Work with twice the area, because the area itself can end with .5.
complexity:
  time: O(n log c)
  space: O(n)
  why: Here c is the size of the coordinates. Each side needs one greatest common divisor.
method:
  name: Area and border instead of counting
  spot:
    - Points of a grid inside a shape are counted
    - All corners of the shape are points of the grid
    - The shape is far too large to visit each point
  steps:
    - Add up the cross products for twice the area.
    - Count the points on the border with greatest common divisors.
    - Put both into the formula of Pick.
  why: >-
    For a rectangle along the grid, you can check the formula directly. Now cut a shape into two along a line between two trees on its fence. Both areas add up. A tree on the cut counts one half on each side, and it is inside the whole shape, where it counts 1. The two trees at the ends of the cut count one half too much each, and this is the extra minus 1 of the second part. So if the formula holds for two of the three shapes, it holds for the third one as well. Half a rectangle, each triangle and each larger shape can be made this way.
ways:
  - name: Test each tree
    time: O(w × h × n)
    note: Only for small shapes, but good for checking. Here w and h are the width and height.
  - name: Row by row
    time: O(h × n)
    note: Find where each row of trees crosses the fence, and count between the crossings.
  - name: The formula of Pick
    time: O(n log c)
    note: Does not depend on the size of the shape.
tips:
  - Check your formula with a square of one metre. It has the area 1, 4 trees on the fence and 0 inside.
  - The running sum can be much larger than the final area if the fence turns in many circles. Test if your numbers can hold that.
  - A side from one tree to another has gcd + 1 trees with both ends. Count only one end, so that no corner counts twice.
twists:
  - change: There is a pond inside with its own corners on the grid.
    then: Use the formula for both shapes. Subtract the trees inside the pond and on its border.
  - change: The corners are not on the grid.
    then: The formula fails. Count under each side with a sum of rounded values, which can be found in a few steps like a common divisor.
  - change: Trees are only at places where x + y is even.
    then: Turn the grid by 45 degrees with u = (x + y) / 2 and v = (x - y) / 2. If all corners are such places, the formula works there.
practice:
  name: Polygon Lattice Points
  url: https://cses.fi/problemset/task/2193
bug:
  hints:
    - In the samples, the corners are given against the direction of a clock.
    - Give the corners of a square in the other order. What is the sign of the sum?
  broken: 'const twice = sum'
  fixed: 'const twice = Math.abs(sum)'
  why: The sum is negative if the corners are given clockwise. The broken line then puts a negative area into the formula.
---
In a huge orchard, a tree stands at each point where both coordinates are whole numbers. The unit is one metre.

A farmer builds a fence around a piece of the orchard. It has `n` corners, and each corner is at a tree. Between two neighbouring corners, the fence runs straight. It never crosses or touches itself.

How many trees are inside, and how many stand exactly on the fence?

## Input

The first line has `n`. Each of the next `n` lines has `x` and `y` of a corner. The corners are given in the order around the fence, in one of the two directions.

## Output

Print the number of trees inside the fence, and the number of trees on it, with the corners included.

## Limits

- `3 ≤ n ≤ 100,000`
- `-100,000 ≤ x, y ≤ 100,000`
- three corners in a row can lie on one straight line
