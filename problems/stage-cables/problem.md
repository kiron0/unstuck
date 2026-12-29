---
title: Stage cables
level: medium
topic: geometry
added: 2026-12-29T01:16:00+06:00
summary: Straight cables lie on the floor of a stage. Count the pairs that touch, even in a single point.
time: 2
memory: 256
samples: 2
notes:
  - Cables 1 and 2 cross in the middle. Cable 3 starts exactly where cable 1 ends, and this counts as well. Cable 4 touches nothing.
  - All three cables lie on the same line. The first two share one point, and then there is a gap.
hints:
  - Draw a long line through the first cable. Where must the two ends of the second cable be, so that they can meet?
  - The ends must lie on different sides of this line, or on it. The same must be true the other way round. You can find the side with one small formula and whole numbers only.
  - One case is left. If all four ends lie on one line, both tests say yes, even when there is a gap. So also check that the ranges of the cables overlap, from left to right and from bottom to top.
quiz:
  options: [two-pointers, union-find, graphs]
  tell: >-
    You have points with coordinates, and the question is on which side of a line they are. The turn test answers this without angles, slopes or fractions.
thinking:
  limits: >-
    1,500 cables make about 1.1 million pairs, so you may look at every pair. The hard part is not the speed. It is to be right in every special case.
  slow: >-
    Write each cable as a line with a slope, work out the crossing point, and check that it lies on both cables. Vertical cables have no slope, parallel ones have no crossing point, and fractions are never quite exact.
  pattern: >-
    You don't need the crossing point, only a yes or no. Go from `a` to `b`, then look at `c`. The sign of one product tells you whether `c` is on the left, on the right, or exactly on the line. This is called the cross product, and it stays a whole number.
  build: >-
    For cables `p` and `q`, find the sides of both ends of `q` as seen from `p`. If the two signs have a product of at most zero, `q` reaches the line of `p`. Do the same with `p` and `q` swapped. At last, compare the ranges of both cables in both directions.
  corners: >-
    Touching with one end counts, so zero must be allowed. Cables on the same line give zero everywhere, and only the ranges can tell them apart. For cables that stand upright, the range from left to right is a single value, so the other direction is needed too.
complexity:
  time: O(n²)
  space: O(n)
  why: Each pair of cables needs four turn tests and two range tests, and no loop.
method:
  name: Which side is it on?
  spot:
    - Points or lines with whole numbers
    - A yes or no about crossing, touching or turning
    - Slopes and fractions would cause trouble
  steps:
    - Write a function for the turn from `a` to `b` to `c`. Only its sign matters.
    - Check that the ends of the second line are not both on the same side of the first.
    - Check it again with both lines swapped.
    - Compare the ranges, to handle parts of the same line.
  why: >-
    If the two lines are not parallel, they meet in exactly one point. The first test says that this point lies on the second cable, the second test says that it lies on the first. If they are parallel but apart, both ends are strictly on one side, and the test fails. If they are on one line, they share a point exactly when their ranges overlap in both directions.
ways:
  - name: Slopes and crossing points
    time: O(n²)
    note: Many special cases, and rounding can give wrong answers.
  - name: Turn tests and ranges
    time: O(n²)
    note: Whole numbers only, and one rule for every case.
  - name: Turn tests, then a separate check for each zero
    time: O(n²)
    note: Also exact. If a turn is zero, ask whether that end lies on the other cable.
  - name: A sweep from left to right
    time: O(n log n) to find one pair
    note: Needed for many cables, when you only ask whether any two touch.
tips:
  - Use only the sign of a turn. The product of two turns can be too large, even for 64 bits.
  - With coordinates up to a million, one turn can reach about 10^13. That needs 64 bits in C++.
  - Test upright cables, cables on one line, and cables that share an end. Most mistakes hide there.
twists:
  - change: Only real crossings count, and touching does not
    then: Ask for a product below zero in both tests. Then the range test is not needed.
  - change: Is a point inside a fence with many corners?
    then: Draw a ray from the point, and count how many sides of the fence it crosses. An odd number means inside.
  - change: Which cables hang together, directly or through others?
    then: Join each touching pair with union-find.
practice:
  name: Line Segment Intersection
  url: https://cses.fi/problemset/task/2190
bug:
  hints:
    - In the second sample, the cables lie on one line from left to right. What if they stand upright?
    - Two upright cables on one line can have a gap. Which test could see it?
  broken: if (overlap(p, q, 0) && reaches(p, q) && reaches(q, p)) pairs++
  fixed: if (overlap(p, q, 0) && overlap(p, q, 1) && reaches(p, q) && reaches(q, p)) pairs++
  why: The broken line compares only the ranges from left to right. Two upright cables on the same line have the same range there, so they count as touching even with a gap between them.
---
`n` cables lie on the floor of a stage. Each one is a straight line between two points. Wherever two cables touch, somebody could trip, so each such pair gets a piece of tape.

Two cables touch if they have at least one point in common. This can be a crossing, a shared end, or a part where one lies on top of the other.

Count the pairs of cables that touch.

## Input

The first line has `n`. Each of the next `n` lines has four whole numbers `x1`, `y1`, `x2` and `y2`, the two ends of one cable.

## Output

Print the number of pairs that touch.

## Limits

- `1 ≤ n ≤ 1,500`
- All coordinates are between `-1,000,000` and `1,000,000`
- The two ends of a cable are different points
