---
title: Four pegs for a square tent
level: easy
topic: geometry
added: 2027-01-02T06:14:00+06:00
summary: You get the places of four pegs, in any order. Do they form a square, maybe a turned one?
time: 1
memory: 256
samples: 2
notes:
  - The first four pegs are a square that stands on its corner. The next four form a rectangle with the sides 2 and 3.
  - In the second group, two pegs are in the same place, so this is no square.
hints:
  - The pegs can be in any order, so you do not know which ones are neighbours. Is there something that does not depend on the order?
  - Four points have six distances. How many different values do they have in a square?
  - Sort the six distances. In a square, the first four are the sides and the last two are the diagonals. How are the lengths of a side and a diagonal related? Use squares of lengths, and you need no roots.
quiz:
  options: [number-theory, hashing, greedy]
  tell: >-
    Points are given, and the question is about their shape. Distances do not change when a shape is turned or moved.
thinking:
  limits: >-
    There are only four points each time, so the time does not matter. But there are up to 50,000 groups, and the coordinates go up to 10,000,000, so the squares of lengths get large.
  slow: >-
    Try all 24 orders of the points, and check if the sides are equal and the corners are right.
  pattern: >-
    The six distances describe the shape fully, no matter how it is turned. So sort them and compare them with the distances of a square.
  build: >-
    For each pair of points, compute the square of the distance. This is the square of the difference in x plus the square of the difference in y. Sort the six numbers. The points form a square if the smallest number is larger than 0, the first four are equal, and the last two are both twice as large as a side.
  corners: >-
    If all pegs are in one place, all distances are 0, and this is no square. Four equal sides are not enough, because a pushed square has them too. Do not use roots, because rounding can make equal lengths different.
complexity:
  time: O(t)
  space: O(t)
  why: Each group has six distances, and sorting six numbers is a fixed amount of work.
method:
  name: Compare all distances
  spot:
    - A shape can be moved and turned
    - The order of the points is not known
    - There are only a few points
  steps:
    - Compute the squares of all distances.
    - Sort them.
    - Compare them with the wanted shape.
  why: >-
    In a square with the side s, four distances are s, and the two diagonals have the square 2 × s². So the sorted list looks as described. Now suppose that the list looks like this. Each pair of points has the distance s or the longer one, and there are exactly two long pairs. If both long pairs had a point in common, the other ends of them would have the distance s from each other, and the fourth point would have the distance s to all three. But then it would be the middle of a circle with the radius s through these three points, and the long pairs would not fit to it. So the two long pairs have no common point, and they are the diagonals of a shape with four equal sides. And since the square of a diagonal is the sum of the squares of two sides, each corner is a right angle.
ways:
  - name: All orders
    time: O(t)
    note: Go around the points in each order, and check sides and right angles. Good for testing.
  - name: Middle and turn
    time: O(t)
    note: In a square, both diagonals have the same middle and the same length, and they cross in a right angle. First you have to find out which pairs are the diagonals.
  - name: Six sorted distances
    time: O(t)
    note: No case is special, and only whole numbers are used.
tips:
  - For questions about a shape, look for values that do not change when it is turned.
  - Compare squares of distances and leave out the root.
  - Always think of points in the same place.
twists:
  - change: The question is about a rectangle.
    then: The sorted distances come in three pairs, and the smallest two together are as large as the largest. A side must not be 0.
  - change: You get many points and count all squares.
    then: Put the points into a set. For each pair, compute where the other two corners must be.
  - change: The points are in space.
    then: Nothing changes. Add the third difference to each distance.
practice:
  name: Valid Square
  url: https://leetcode.com/problems/valid-square/
bug:
  hints:
    - In the samples, there is no group with four equal sides that is not a square.
    - Draw the points (0, 3), (4, 0), (8, 3) and (4, 6). All four sides have the length 5. Are the corners right?
  broken: 'return side > 0 && side === list[3]'
  fixed: 'return side > 0 && side === list[3] && list[4] === 2 * side && list[5] === 2 * side'
  why: Four equal sides are not enough, because the shape can be pushed to one side. The diagonals must have the right length too.
---
For a tent, you need four pegs in the ground, and they must be the corners of a square. The square can be turned in any direction. Somebody has already put pegs into the ground, always four for each tent.

You get the places of the pegs for `t` tents. For each tent, find out if its four pegs are the corners of a square. The pegs of a tent are given in any order. A square must have sides that are longer than 0.

## Input

The first line has `t`. Then `t` lines follow with 8 numbers each, `x` and `y` for the first peg, then `x` and `y` for the second one, and so on.

## Output

Print `yes` or `no` for each tent on its own line.

## Limits

- `1 ≤ t ≤ 50,000`
- each coordinate is from `-10,000,000` to `10,000,000`
