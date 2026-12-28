---
title: Close boats
level: hard
topic: geometry
added: 2026-12-29T04:16:00+06:00
summary: Boats are scattered over a lake. Find how close the two nearest ones are, without looking at every pair.
time: 2
memory: 256
samples: 2
notes:
  - The boats at (5, 1) and (6, 3) are nearest. The distances are 1 and 2 in the two directions, and 1 + 4 is 5.
  - Two boats can be at the same place. Then the distance is zero.
hints:
  - Split the lake with a vertical line, so that half of the boats are on each side. What do you know after you have solved both halves?
  - Only pairs across the line are missing. A better pair must lie close to the line. How close?
  - Take the boats in this narrow strip and sort them from south to north. For each boat, only the next few can be better, because boats on the same side cannot be closer together than the best so far.
quiz:
  options: [two-pointers, shortest-paths, union-find]
  tell: >-
    Points with coordinates, and a question about distances. The best value so far tells you how far you have to look, and that leaves only a few candidates for each point.
thinking:
  limits: >-
    100,000 boats make 5 billion pairs. That is too many, so most pairs must be ruled out without a look.
  slow: >-
    Compute the distance of every pair. Nearly all of these boats are far apart, and that is clear from their first coordinate alone.
  pattern: >-
    Once you know some distance `d`, a better pair must be closer than `d` in both directions. So near the dividing line, only a strip matters. And the strip cannot be crowded, since on each side all boats are at least `d` apart. That limits the number of neighbours to a small constant.
  build: >-
    Sort the boats from west to east. Write a function that solves a range. It solves both halves and takes the better result. Then it collects all boats that are closer to the dividing line than this result, sorts them from south to north, and compares each one with the next ones until the gap from south to north is too large.
  corners: >-
    Work with squares only, so no roots and no rounding are needed. Many boats can have the same first coordinate, and then the strip holds all of them. That is fine, because the comparisons still stop early. A range with a single boat has no pair, so its result is infinite.
complexity:
  time: O(n log² n)
  space: O(n)
  why: There are about 17 levels. On each one, every boat is sorted at most once in some strip and compared with a few others.
method:
  name: Split, then check the border
  spot:
    - You look for the best pair among many points
    - Points far apart cannot be the answer
    - A split into halves leaves only pairs across the border
  steps:
    - Sort by the first coordinate and split in the middle.
    - Solve both halves, and keep the better result.
    - Collect the points near the border, closer than this result.
    - Sort them by the second coordinate, and compare each with the next ones while the gap is small enough.
  why: >-
    A pair lies in the left half, in the right half, or across the border. The first two are solved. A better pair across the border has both points in the strip, and their gap in the second direction is also smaller than the result, so the loop reaches it. The loop stays short, because a square with the side of the result can hold only a few points that are that far apart from each other.
ways:
  - name: All pairs
    time: O(n²)
    note: Up to about 10,000 boats.
  - name: Split and check the strip
    time: O(n log² n)
    note: Sorting the strip each time is simple. By merging sorted halves, one logarithm goes away.
  - name: A sweep from west to east
    time: O(n log n)
    note: Keep the last boats in a set, sorted from south to north. Short in C++.
  - name: A grid with random order
    time: O(n) on average
    note: The cells are as wide as the best distance. When it shrinks, build the grid again.
tips:
  - Compare squares of distances. The order is the same, and everything stays a whole number.
  - Stop the inner loop on the gap in one direction, never on the full distance.
  - Test with all points on one vertical line, on one horizontal line, and with equal points.
twists:
  - change: Which two boats are they?
    then: Store the pair together with the best distance.
  - change: The distance is the sum of both gaps, like on city streets
    then: The same method works. Only the formula for the distance changes.
  - change: Find the two boats that are farthest apart
    then: They lie on the outer border of all boats. Build the convex hull and turn a pair of parallel lines around it.
practice:
  name: Minimum Euclidean Distance
  url: https://cses.fi/problemset/task/2194
bug:
  hints:
    - The samples have few boats in each strip. Think of a strip where the next boat is far to the side.
    - If the next boat from south to north is too far away, can the one after it still be close?
  broken: 'if (distance >= best) break'
  fixed: 'if (gap * gap >= best) break'
  why: The boats are sorted from south to north only. A boat can be far away to the side, and the next one can be near. Only the gap from south to north keeps growing, so only this gap may end the loop.
---
`n` boats lie on a large lake. Each boat is a point with two coordinates, `x` from west to east and `y` from south to north.

Find the two boats that are closest to each other. To avoid roots, print the **square** of their distance. For two boats with the gaps `a` and `b` in the two directions, this is `a × a + b × b`.

## Input

The first line has `n`. Each of the next `n` lines has `x` and `y` of one boat.

## Output

Print the square of the smallest distance between two boats.

## Limits

- `2 ≤ n ≤ 100,000`
- All coordinates are between `-10,000,000` and `10,000,000`
