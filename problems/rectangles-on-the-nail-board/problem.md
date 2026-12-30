---
title: Rectangles on the nail board
level: medium
topic: geometry
added: 2026-12-31T03:30:00+06:00
summary: A rubber band goes around four nails and forms a rectangle, in any direction. Count them and find the smallest.
time: 2
memory: 512
samples: 2
notes:
  - The nails (1,0), (3,1), (2,3) and (0,2) form a turned rectangle with the area 5. The nail (5,5) is not part of any.
  - Two corners of this shape are right angles, but one side is slanted, so it is not a rectangle.
hints:
  - Look at a rectangle with its two diagonals. What do they have in common?
  - They have the same length, and they cross exactly in the middle of both. Is every shape with such diagonals a rectangle?
  - Yes. So take all pairs of nails, and sort them into groups by their middle and their length. Any two pairs of a group form a rectangle.
quiz:
  options: [two-pointers, hashing, matching]
  tell: >-
    You look for a shape in any direction. A fact about its diagonals turns the picture into a simple comparison of numbers.
thinking:
  limits: >-
    There are up to 1,000 nails, so there are about 500,000 pairs, but over 40,000,000,000 groups of four. Work with pairs, and let a map bring the fitting ones together.
  slow: >-
    For each nail, take two others and check for a right angle. Then look whether the fourth corner has a nail. This takes about 1,000,000,000 steps, and each rectangle shows up four times.
  pattern: >-
    A rectangle is fully described by its two diagonals. They share the middle and the length, and nothing else has to be checked.
  build: >-
    For each pair of nails, add up both x values and both y values. This is twice the middle, so there are no halves. Also compute the squared distance. Pack these three numbers into one and use it as a key in a map. In each group, go through all pairs of diagonals and count them. For the area, take the cross product of both diagonals and halve it.
  corners: >-
    Two diagonals with the same middle but different lengths form a slanted shape and no rectangle. Two different diagonals of a group never lie on the same line, so the area is never 0. If there is no rectangle, print 0 twice.
complexity:
  time: O(n² + r)
  space: O(n²)
  why: There are about n² / 2 pairs, and r is the number of rectangles, which are all visited once.
method:
  name: Group the pairs by a common property
  spot:
    - A shape is made of two parts
    - Both parts share some numbers
    - All pairs fit into memory
  steps:
    - Find what the two parts have in common.
    - Compute it for every pair.
    - Put equal ones into one group.
    - Join the pairs inside each group.
  why: >-
    In a rectangle, the diagonals are equally long and cut each other in the middle, so both pairs land in the same group. Now take two pairs from one group. Their four ends all have the same distance from the common middle, so they lie on a circle, and both pairs are diameters of it. An angle over a diameter is a right angle, so all four corners are right angles, and the shape is a rectangle. Each rectangle has exactly two diagonals, so it is counted exactly once.
ways:
  - name: Right angle at each nail
    time: O(n³)
    note: The fourth corner is found in a set. Good for testing.
  - name: Sides in groups by direction
    time: O(n² log n)
    note: Group equal arrows and find pairs of them at a right angle. It works, but needs more care.
  - name: Diagonals in groups
    time: O(n² + r)
    note: Short, and each rectangle is found once.
tips:
  - Use twice the middle and the squared length. Then everything is a whole number, and there are no roots and no halves.
  - Several small numbers can be packed into one large number. Multiply by a number that is larger than every value of the next part.
  - In competitions, a property of the diagonals is often easier than one of the sides. For parallelograms, the middle alone is enough.
twists:
  - change: Count all parallelograms.
    then: Group by the middle only. But pairs on the same line must be left out, because they form no shape.
  - change: Only rectangles with straight sides count.
    then: For each pair of columns, count the rows with nails in both of them.
  - change: You want the largest rectangle.
    then: Keep the largest cross product. In each group, the best one has diagonals that are nearly at a right angle.
practice:
  name: Minimum Area Rectangle II
  url: https://leetcode.com/problems/minimum-area-rectangle-ii/
bug:
  hints:
    - In the samples, no two pairs of nails share a middle, except the two diagonals of the rectangle.
    - What do you know about two pairs that only share their middle?
  broken: 'const name = (x + a) * 4001 + y + b'
  fixed: 'const name = ((x + a) * 4001 + y + b) * 8000001 + (x - a) ** 2 + (y - b) ** 2'
  why: The broken line puts all pairs with the same middle into one group, no matter how long they are. Two such pairs form a parallelogram, and most of these are not rectangles.
---
A board has `n` nails. You can put a rubber band around four nails. If the band forms a rectangle with these nails at its four corners, you have a frame for a picture. The rectangle may be turned in any direction, and a square is a rectangle too. Other nails may be inside the band or touch it.

The place of each nail is given by two whole numbers. No two nails are at the same place.

Count the possible rectangles, and find the smallest area.

## Input

The first line has `n`. Each of the next `n` lines has the numbers `x` and `y` of a nail.

## Output

Print the number of rectangles and the area of the smallest one. The area is always a whole number. If there is no rectangle, print `0 0`.

## Limits

- `1 ≤ n ≤ 1,000`
- `x` and `y` are from `0` to `2,000`
