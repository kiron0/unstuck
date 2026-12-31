---
title: Two rugs on the floor
level: easy
topic: geometry
added: 2026-12-31T19:20:00+06:00
summary: Two rectangular rugs lie in a room, maybe one partly on the other. How much of the floor do they cover?
time: 2
memory: 256
samples: 2
notes:
  - In the first room, the rugs have the areas 12 and 12, and they share a piece of 2 by 2. This makes 20. In the second one, they lie side by side and only touch.
  - The small rug lies completely on the large one.
hints:
  - Add the areas of the two rugs. What is wrong with this number if they overlap?
  - The shared piece is a rectangle too. Where is its left side, and where is its right side?
  - Its left side is the larger one of the two left sides, and its right side is the smaller one of the two right sides. The same works for bottom and top. If one of the two lengths is not positive, nothing is shared.
quiz:
  options: [segment-trees, prefix-sums, greedy]
  tell: >-
    There are only two shapes, and all sides are parallel to the walls. So each direction can be handled alone, with one largest and one smallest value.
thinking:
  limits: >-
    There are up to 100,000 rooms, so each one needs a small fixed number of steps. The coordinates go up to 10,000,000, so you cannot mark the covered squares.
  slow: >-
    Mark each square metre that a rug covers, and count the marks. This works for small rooms only.
  pattern: >-
    Count both rugs, and take away what was counted twice. For the shared piece, look at the shadow of the rugs on each wall. Two ranges on a line share the part between the later start and the earlier end.
  build: >-
    Compute both areas and add them. The shared width is the smaller right side minus the larger left side, and the shared height is the smaller top minus the larger bottom. Change each of them to 0 if it is negative. Then subtract their product.
  corners: >-
    If the rugs are apart in both directions, both lengths are negative and their product is positive, so change each one to 0 before you multiply. Coordinates can be negative. The areas do not fit into 32 bits.
complexity:
  time: O(q)
  space: O(1)
  why: Each room needs only a few comparisons and multiplications.
method:
  name: Later start, earlier end, in each direction
  spot:
    - Rectangles with sides parallel to the axes
    - You need what two of them share
    - Only a few shapes at the same time
  steps:
    - Look at each direction alone.
    - Shared part from the later start to the earlier end.
    - Set it to 0 if it is negative.
    - Multiply, and take it away once.
  why: >-
    A point lies on both rugs exactly if its position from left to right is inside both widths, and its position from bottom to top is inside both heights. These two conditions have nothing to do with each other, so the shared piece is a rectangle again. A position is inside both ranges if it is after both starts and before both ends, so between the larger start and the smaller end. If the end comes before the start, there is no such position, and the length is 0. The sum of both areas counts each point of the shared piece twice and all others once. So taking the piece away once gives the covered floor.
ways:
  - name: Mark the squares
    time: O(area)
    note: Easy to trust, and good for testing in small rooms.
  - name: Many cases
    time: O(1)
    note: Left of, right of, inside, over a corner. It works, but there are many cases and it is easy to forget one.
  - name: Largest start and smallest end
    time: O(1)
    note: One formula for all cases.
tips:
  - Do not draw all the ways in which two rectangles can lie. Two ranges on a line are much easier, and you use them twice.
  - Change a negative length to 0 as early as you can, before it gets into a product.
  - The same idea tests if two things overlap in time. The later start must be before the earlier end.
twists:
  - change: There are three rugs.
    then: Add the three areas, subtract the shared piece of each pair, and add the piece that all three share.
  - change: There are 100,000 rugs in one room.
    then: Move a line over the floor, and keep the covered length on this line in a segment tree.
  - change: The rugs are boxes with a height.
    then: Handle the third direction in the same way, and multiply three lengths.
practice:
  name: Rectangle Area
  url: https://leetcode.com/problems/rectangle-area/
bug:
  hints:
    - In the samples, the rugs share something, or they are apart in only one direction.
    - One rug lies in the lower left corner of the room, and the other one in the upper right corner. Which signs do the two lengths have?
  broken: 'const shared = Math.max(0, width * height)'
  fixed: 'const shared = Math.max(0, width) * Math.max(0, height)'
  why: If the rugs are apart in both directions, both lengths are negative. Their product is positive, and the broken line takes away an area that nobody shares.
---
You help a friend to move into a new home. In each room, there are two rectangular rugs on the floor. Their sides are parallel to the walls. Sometimes one of them lies partly or completely on the other one.

Your friend wants to know how much of the floor is covered in each room. Where the rugs lie on each other, the floor counts only once.

You have measured where the corners are. All numbers are in metres, from a fixed point in the room, so they can be negative too. Some of these rooms are really large.

## Input

The first line has `q`, the number of rooms. Each of the next `q` lines has eight numbers. The first four are `x1`, `y1`, `x2` and `y2`, the lower left corner and the upper right corner of the first rug. The last four are the same for the second rug.

## Output

For each room, print the covered area on its own line.

## Limits

- `1 ≤ q ≤ 100,000`
- all coordinates are whole numbers from `-10,000,000` to `10,000,000`
- `x1 < x2` and `y1 < y2` for each rug
