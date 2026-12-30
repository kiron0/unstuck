---
title: The longest banner
level: hard
topic: geometry
added: 2026-12-30T14:30:00+06:00
summary: A banner will hang between two of the poles on a festival field. Which two poles are farthest apart?
time: 2
memory: 256
samples: 2
notes:
  - The poles at (0, 0) and (6, 5) are the farthest apart. The square of their distance is 36 + 25.
  - All three poles stand in one line, and the two outer ones are farthest apart.
hints:
  - Can a pole in the middle of the field be one of the two? Which poles are worth looking at?
  - Only the corners of the tightest fence around all poles matter. But there can still be thousands of corners, so you should not compare all pairs of them.
  - Lay the edge of a ruler along one side of the fence and look for the corner that is farthest from this side. When you go on to the next side, this corner only moves forwards, never back.
quiz:
  options: [prefix-sums, union-find, bits]
  tell: >-
    Points in the plane and a largest distance. Only the corners of the hull count, and the opposite corner moves around it in one direction.
thinking:
  limits: >-
    There are up to 100,000 poles, so there are 5,000,000,000 pairs. That is too many, also if you leave out some of them by chance.
  slow: >-
    Compare all pairs of poles. That is good for up to about 5,000 poles.
  pattern: >-
    The two farthest poles are always corners of the hull. And they are opposite to each other, so you can lay two parallel rulers against them with all poles in between.
  build: >-
    Sort the poles and build the hull, the lower part from left to right and the upper part from right to left. Then go around the hull side by side. For each side, move the opposite corner forwards as long as the next corner is farther from the line through the side. Compare the distances from the opposite corner to both ends of the side with the best one so far.
  corners: >-
    All poles can stand in one line. Then the hull has only two corners. A side can be parallel to the opposite side, and then two corners are equally far from it. The squares of the distances go up to 8,000,000,000,000, so 32 bits are not enough.
complexity:
  time: O(n log n)
  space: O(n)
  why: Sorting takes the most time. The hull is built in one walk, and then both the side and the opposite corner go around it only about once.
method:
  name: Two rulers around the hull (rotating calipers)
  spot:
    - The largest distance between points
    - The smallest width or box around points
    - The far point only moves forwards
  steps:
    - Build the hull of the points.
    - Go along its sides in order.
    - For each side, move the opposite corner to the farthest one from the line.
    - Compare the distances to both ends of the side.
  why: >-
    Take the two farthest points, and draw a line through each of them at a right angle to their connection. All other points lie between these lines, because a point outside of them would be even farther from one of the two. So both are corners that two parallel rulers can touch. Now turn the rulers around the hull. They change a corner only when one of them lies along a side. The far corner of this side is then on the other ruler, so each pair that the rulers can touch is an end of a side and its far corner. When the side turns further, the far corner turns in the same direction, so it never has to go back.
ways:
  - name: Compare all pairs
    time: O(n²)
    note: Good for testing, and fast enough for a few thousand points.
  - name: Compare all pairs of corners
    time: O(n log n + h²)
    note: Here, h is the number of corners. Often enough, but slow if the poles stand on a large circle.
  - name: Two rulers around the hull
    time: O(n log n)
    note: Fast for each input, and useful for many other questions about shapes.
tips:
  - Move the opposite corner by its distance from the line, not by its distance from the corner. The second one can go down and up again.
  - Stay with squares and whole numbers. You do not need a root to compare distances.
  - Leave points in the middle of a side out of the hull. They would only make special cases.
twists:
  - change: You want the smallest gap between two parallel walls that the poles fit into.
    then: The same walk works. Take the smallest distance between a side and its far corner.
  - change: Distance means the steps along streets, so the difference in x plus the difference in y.
    then: It gets much easier. Only the largest and smallest values of x + y and x - y matter.
  - change: New poles are put up, and you ask again after each one.
    then: Keep the hull in a sorted structure, or answer all questions together from the end.
practice:
  name: Robert Hood
  url: https://open.kattis.com/problems/roberthood
bug:
  hints:
    - In the samples, the far corner never has to move by more than one corner for a side.
    - What happens when a sharp turn follows a long side? How far can the opposite corner have to go then?
  broken: if (area(one, other, hull[(far + 1) % corners]) > area(one, other, hull[far])) far = (far + 1) % corners
  fixed: while (area(one, other, hull[(far + 1) % corners]) > area(one, other, hull[far])) far = (far + 1) % corners
  why: The broken line moves the opposite corner by at most one corner for each side. But at a sharp turn of the hull, the direction changes a lot, and the opposite corner can have to pass many corners at once. If it stays behind, the pairs that are compared are no longer opposite to each other. It has to move on until the next corner is not farther any more.
---
On a festival field, there are `n` tall poles. The town wants to hang one long banner between two of them, and it should be as long as possible.

You know where each pole stands. Which two poles are the farthest apart?

To avoid rounding, give the square of the distance. If two poles differ by `a` in one direction and by `b` in the other, this is `a × a + b × b`.

## Input

The first line has `n`. Each of the next `n` lines has two whole numbers `x` and `y`, the place of a pole. All poles stand at different places.

## Output

Print the square of the largest distance between two poles.

## Limits

- `2 ≤ n ≤ 100,000`
- `-1,000,000 ≤ x, y ≤ 1,000,000`
