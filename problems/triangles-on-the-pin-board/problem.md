---
title: Triangles on the pin board
level: medium
topic: geometry
added: 2026-12-31T15:21:00+06:00
summary: Any three pins can hold a rubber band. How many of these triangles are acute, right or obtuse?
time: 3
memory: 256
samples: 2
notes:
  - The first three pins make a right triangle. The last three make an acute one. The other two triangles have an angle of more than 90 degrees.
  - There is only one triangle, and all its angles are smaller than 90 degrees.
hints:
  - How can you see the kind of a triangle from a single one of its angles?
  - A triangle has at most one angle of 90 degrees or more. So count the right angles and the obtuse angles at each pin, and you count each such triangle once. How do you count these angles at one pin without looking at all pairs of other pins?
  - Sort the directions to the other pins around this pin. For each direction, all partners between 90 and 180 degrees further around stand next to each other. Move a finger around the circle to count them. The acute triangles are the rest.
quiz:
  options: [two-pointers, binary-search, number-theory]
  tell: >-
    The kind of a triangle is decided by one angle at one corner. Sorting directions around a point turns angles into places in a row.
thinking:
  limits: >-
    There are up to 1,000 pins, so there are up to 166,167,000 triangles. Checking each one takes three small computations, which is too slow in some languages. Sorting the directions around each pin takes about 10,000,000 steps in total.
  slow: >-
    Take all sets of three pins. At each corner, compute the scalar product of the two sides. It is positive for an acute angle, 0 for a right angle and negative for an obtuse one.
  pattern: >-
    All three angles of an acute triangle matter, but for the others a single angle decides. So count those two kinds directly, corner by corner, and get the acute ones as the rest of all triangles.
  build: >-
    For each pin, compute the directions to all others as angles and sort them. Write the list twice, the second time with a full turn added. For a limit L, let a finger run ahead of each direction as long as the difference is smaller than L. The sum of these distances is the number of pairs below L. The numbers for limits just below and just above 90 and 180 degrees give the right angles, the obtuse angles and the flat ones.
  corners: >-
    Three pins on one line are no triangle. They make an angle of exactly 180 degrees at the pin in the middle, so count these cases and take them away too. From the two sides of a flat angle, both see the other one at 180 degrees, so each one is counted twice. Angles from the computer are rounded, so compare with a small tolerance.
complexity:
  time: O(n² log n)
  space: O(n)
  why: For each of the n pins, the directions to the others are sorted once. The finger goes around the circle once for each limit.
method:
  name: Count by the one angle that decides
  spot:
    - Triangles have to be counted by their angles
    - One large angle settles the kind
    - About a thousand points, so n² log n is fine
  steps:
    - Take each point as the corner.
    - Sort the directions to the others.
    - Count pairs by their difference with a finger.
    - Get the remaining kind by subtraction.
  why: >-
    The angles of a triangle add up to 180 degrees, so at most one of them is 90 degrees or more. So each right or obtuse triangle is counted at exactly one corner, and acute ones at none. For a fixed corner, each pair of other pins has two differences, going around one way or the other, and they add up to 360 degrees. Only one of them is below 180 degrees, so the pair is counted once. Three pins on a line have one flat angle, at the pin in the middle. So all sets of three pins fall into four kinds, and the last one is the rest.
ways:
  - name: All sets of three pins
    time: O(n³)
    note: Only whole numbers, no rounding. Good for testing.
  - name: Directions and binary search
    time: O(n² log n)
    note: For each direction, search the borders at 90 and 180 degrees in the sorted list. This is as good as the finger, with a bit more work.
  - name: Directions and a finger
    time: O(n² log n)
    note: After sorting, one walk around the circle for each limit.
tips:
  - Count the kinds that can be seen at one place, and get the difficult kind by subtraction.
  - Write a sorted circle twice in a row. Then you never have to think about the jump from the end to the start.
  - A tolerance is safe only if real differences are much larger. Here, two different angles between pins differ by more than 0.0000001, and the rounding error is about 0.000000000000001.
twists:
  - change: The coordinates can be up to 1,000,000,000.
    then: Now angles can be closer than the rounding error. Sort the directions with cross products of whole numbers, without angles.
  - change: You want the number of triangles that contain a given point.
    then: Sort the directions around this point. A triangle does not contain it if all its corners lie within half a turn, and you can count these with a finger.
  - change: You want the number of triangles with two equal sides.
    then: At each pin, group the others by their distance, and count the pairs in each group. Take care of triangles with three equal sides.
practice:
  name: Classification of Triangles
  url: https://atcoder.jp/contests/abc033/tasks/abc033_d
bug:
  hints:
    - In the samples, no three pins are on one line.
    - The pins are at (0, 0), (1, 1) and (2, 2). How many triangles are there?
  broken: 'const acute = all - right - obtuse'
  fixed: 'const acute = all - right - obtuse - flat / 2'
  why: Three pins on one line are not a triangle. The broken line counts them as acute, because they are neither right nor obtuse.
---
There are `n` pins on a board. If you put a rubber band around three pins that are not on one line, you get a triangle.

A triangle is right if it has an angle of exactly 90 degrees. It is obtuse if it has an angle of more than 90 degrees. If all its angles are smaller than 90 degrees, it is acute.

Look at all ways to choose three pins. How many triangles of each kind are there? If three pins are on one line, they do not make a triangle and do not count.

## Input

The first line has `n`. Each of the next `n` lines has the two coordinates `x` and `y` of a pin. No two pins are at the same place.

## Output

Print three numbers on one line, the number of acute triangles, the number of right triangles and the number of obtuse triangles.

## Limits

- `3 ≤ n ≤ 1,000`
- all coordinates are whole numbers from `-1,000` to `1,000`
