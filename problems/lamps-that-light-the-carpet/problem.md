---
title: Lamps that light the carpet
level: easy
topic: geometry
added: 2027-01-01T09:23:00+06:00
summary: Each lamp lights a circle on the floor. Count the circles that touch or cover some part of a rectangle.
time: 2
memory: 256
samples: 2
notes:
  - The first lamp is 5 away from the corner at (4, 3), and its light reaches exactly 5. The second one is about 2.8 away from the corner at (0, 0), but reaches only 2.
  - The lamp reaches the corner at (2, 2), which is about 1.4 away.
hints:
  - A circle meets the rectangle if one point of the rectangle is close enough to the lamp. Which point would you check?
  - The nearest one. Look at x alone. If the lamp is to the left of the carpet, the nearest x is the left side. If it is to the right, it is the right side. And if it is in between?
  - In between, the nearest x is the x of the lamp itself. Do the same for y. Then compare the squared distance to this point with the squared radius.
quiz:
  options: [binary-search, greedy, prefix-sums]
  tell: >-
    Shapes with coordinates, and the question is only if they meet. Then look for the point that decides, and compare one distance.
thinking:
  limits: >-
    There are up to 200,000 lamps, and each one needs only a few steps. The numbers go up to 1,000,000, so the squares stay below 10,000,000,000,000, which is exact in normal numbers.
  slow: >-
    Check all points of the carpet for each lamp. With real carpets, there are endless points, and even the whole numbers are far too many.
  pattern: >-
    A circle with the lamp in its middle grows evenly. The first point of the carpet that it touches is the one nearest to the lamp. So a single point decides. And for a rectangle with straight sides, x and y can be looked at separately.
  build: >-
    For each lamp, move x into the range from the left to the right side. If it is outside, take the nearer side. Do the same for y. This is the nearest point. Compute the squares of the two differences, add them, and compare with the squared radius.
  corners: >-
    The lamp can stand on the carpet, and then the distance is 0. It can stand next to the middle of a side, and then the nearest point is not a corner. If the light just touches the edge, it counts.
complexity:
  time: O(n)
  space: O(n)
  why: Each lamp is checked with a fixed number of steps.
method:
  name: Find the nearest point, then compare
  spot:
    - A circle and a rectangle with straight sides
    - Only touching or not touching matters
    - Whole numbers that should stay exact
  steps:
    - Push x into the range of the rectangle.
    - Push y into its range too.
    - Compute the squared distance to this point.
    - Compare it with the squared radius.
  why: >-
    The squared distance from the lamp to a point of the carpet is the sum of two parts, one for x and one for y. On the carpet, x and y can be chosen freely and independently, each in its own range. So the sum is smallest if both parts are as small as possible. The part for x is the smallest at the value of the range that is nearest to the x of the lamp. This is the x itself if it lies in the range, and otherwise the nearer end. The same is true for y. If even this nearest point is farther away than the radius, no point of the carpet gets light. If it is not, this point gets light. So the test is right in both cases.
ways:
  - name: Check all points
    time: O(n × area)
    note: Good for testing small carpets with whole numbers. The nearest point always has whole numbers here.
  - name: Many cases
    time: O(n)
    note: Look at the nine zones around the carpet, one after another. It works, but it is easy to forget one.
  - name: Nearest point
    time: O(n)
    note: Two short lines do the work of all nine zones.
tips:
  - Ask for the point that decides. Often the nearest or the farthest one is enough.
  - Compare squared distances. Then you need no roots, and everything stays exact.
  - Pushing a number into a range is the larger one of low and x, and then the smaller one of this and high.
twists:
  - change: The whole carpet must be lit by the lamp.
    then: Now the farthest point decides. It is always a corner. Take the side that is farther away, for x and for y.
  - change: The carpet is turned by some angle.
    then: Turn the whole floor back, so that the carpet has straight sides again. Distances do not change by this.
  - change: There are many carpets and only one lamp.
    then: The same test works. Just change what the loop goes through.
practice:
  name: Circle and Rectangle Overlapping
  url: https://leetcode.com/problems/circle-and-rectangle-overlapping/
bug:
  hints:
    - In the samples, the nearest point of the carpet is always a corner.
    - A lamp stands close to the middle of a long side. How far is it to the corners?
  broken: 'const nearX = x - left < right - x ? left : right'
  fixed: 'const nearX = Math.min(Math.max(x, left), right)'
  why: The broken line always goes to one of the two sides. If the lamp is between them, the nearest x is its own x.
---
In a large hall, there is a rectangular carpet. Its sides are parallel to the walls. Above the floor, `n` lamps hang from the ceiling. Each lamp lights a circle on the floor, with its middle right below the lamp.

A lamp is useful if at least one point of the carpet gets light from it. The edge of the circle and the edge of the carpet count too, so it is enough if they just touch.

How many lamps are useful?

## Input

The first line has `n`. The second line has four numbers, the left side, the lower side, the right side and the upper side of the carpet. Each of the next `n` lines has three numbers `x`, `y` and `r`, the place of a lamp and the radius of its circle.

## Output

Print the number of useful lamps.

## Limits

- `1 ≤ n ≤ 200,000`
- all places are from `-1,000,000` to `1,000,000`
- the left side is smaller than the right side, and the lower side is smaller than the upper side
- `1 ≤ r ≤ 1,000,000`
