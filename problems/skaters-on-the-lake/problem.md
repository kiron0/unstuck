---
title: Skaters on the lake
level: medium
topic: geometry
added: 2026-12-31T10:20:00+06:00
summary: A frozen lake has no bays, only corners that point outwards. For each skater, find out if they are on the ice.
time: 2
memory: 256
samples: 2
notes:
  - The first skater is in the middle of the square, the second one is on the right side, and the third one is too far to the right.
  - The last skater is close to the corner at the top, but outside.
hints:
  - To check one skater, you could walk once around the shore. The lake must be on your left side at each step, and so must the skater. Can you skip most of the shore?
  - Stand at the first corner and look at all others. You see them in order from right to left. So the lines to them cut the lake into thin triangles. In which triangle can the skater be?
  - Find it by halving. Take a corner in the middle, and check on which side of the line the skater is. In the end, only one part of the shore is left that you have to look at.
quiz:
  options: [binary-search, segment-trees, two-pointers]
  tell: >-
    The answer depends on which side of some lines a point is. The corners are already in order around one of them, so you can halve.
thinking:
  limits: >-
    There are up to 100,000 corners and 100,000 skaters. Walking around the shore for each skater takes up to 10,000,000,000 steps. With halving, each skater takes about 17 checks.
  slow: >-
    For each skater, check all sides of the lake. If the skater is to the left of all of them, they are on the ice. This is right, and good for a few thousand corners.
  pattern: >-
    Because the lake has no bays, the lines from the first corner to all others are sorted by their direction. So the question "is the skater to the left of this line" is answered with yes, yes, yes, and then only no.
  build: >-
    Use the turn test, which tells you if three points make a left turn, a right turn or a straight line. First check the two sides at the first corner. If the skater is to the right of the first side or to the left of the last one, they are on land. Then find the last corner i for which the skater is not to the right of the line from the first corner to i. Now test the side from i to i + 1. A right turn means land, a straight line means shore. Otherwise it is ice, unless the skater is on one of the two sides at the first corner.
  corners: >-
    Points exactly on the shore are the hard part, above all on the two sides that begin at the first corner, because the halving does not test these. A skater can also stand exactly on a corner, even the first one. A point can be on the line of a side, but outside of it. Use whole numbers only, so that a straight line is found exactly.
complexity:
  time: O(n + q log n)
  space: O(n)
  why: Each skater takes one search by halving over the corners and three more turn tests.
method:
  name: Fan from one corner, search by halving
  spot:
    - A shape without dents
    - Many points against one shape
    - The corners are given in order
  steps:
    - Take the first corner as the centre of a fan.
    - Reject points outside of its angle.
    - Find the triangle by halving.
    - Test the outer side of it.
  why: >-
    The lines from the first corner to all others split the lake into triangles, and their directions turn in one way only. A skater within the angle at the first corner is in exactly one of the slices between two such lines, or on a line. Inside this slice, the lake ends at the side between the two corners. So one test against this side decides between ice and land. All other sides cannot matter, because they are outside of the slice.
ways:
  - name: Check all sides
    time: O(n × q)
    note: The skater must be on the left of each side. Good for testing.
  - name: Lower and upper shore
    time: O((n + q) log n)
    note: Split the shore at its leftmost and rightmost corner. Search the skater's x in both halves, and compare the heights.
  - name: Fan from one corner
    time: O(n + q log n)
    note: Only turn tests, and no split of the shore.
tips:
  - Write the turn test once, and build everything from it. Almost all of flat geometry with whole numbers works like this.
  - Decide what happens on the border before you write any code, and make a test with a point on every side and every corner.
  - The largest value of the turn test here is about 800,000,000,000,000. This is still exact in a double, but not in a 32-bit number.
twists:
  - change: The lake has bays.
    then: Now the fan does not work. Count how often a ray from the skater crosses the shore.
  - change: You want to know if a second lake shape lies completely inside the first one.
    then: It is enough to test all of its corners.
  - change: You want to know how far a skater outside is from the ice.
    then: Search the side that is seen from the skater, and compute the distance to it.
practice:
  name: Polygons
  url: https://codeforces.com/problemset/problem/166/B
bug:
  hints:
    - In the samples, no skater is on the side between the last corner and the first one.
    - The halving looks only at the outer side of a slice. Which two sides of the lake are never an outer side?
  broken: 'return side === 0 || first === 0 ? "shore" : "ice"'
  fixed: 'return side === 0 || first === 0 || last === 0 ? "shore" : "ice"'
  why: The side from the last corner back to the first one also begins at the centre of the fan. A skater on it is to the left of the outer side of the last slice, so the broken line says ice.
---
A lake is frozen. Seen from above, its shore consists of `n` straight sides. The lake has no bays, so each corner points outwards, and the straight way between any two places on the ice never leaves the ice. No three corners are on one line.

There are `q` skaters. The place of each corner and of each skater is given by two numbers on a map, `x` to the right and `y` to the top.

For each skater, find out if they are on the ice, exactly on the shore line, or on land.

## Input

The first line has `n` and `q`. Each of the next `n` lines has the numbers `x` and `y` of one corner. They are in order around the lake, against the direction of a clock. Each of the last `q` lines has the numbers `x` and `y` of one skater.

## Output

For each skater, print `ice`, `shore` or `land` on its own line. The corners belong to the shore.

## Limits

- `3 ≤ n ≤ 100,000`
- `1 ≤ q ≤ 100,000`
- all numbers for places are from `-10,000,000` to `10,000,000`
