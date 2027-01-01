---
title: As far away as the gusts allow
level: hard
topic: geometry
added: 2027-01-01T19:16:00+06:00
summary: Each gust of wind moves a balloon by a fixed arrow. Choose some of them to get as far away as possible.
time: 2
memory: 256
samples: 2
notes:
  - Use the gusts (3, 1) and (2, -4). They lead to (5, -3), and 5 × 5 + 3 × 3 = 34. With all three gusts, the balloon ends at (4, 0), which is not as far.
  - The second gust alone leads to (-3, 4). With the first one, the balloon would end at (-3, 3).
hints:
  - Suppose you know the direction in which the best end point lies. Which gusts would you use then?
  - You would use exactly the gusts that bring the balloon further in this direction. Where do their arrows lie, if all arrows start at the same point?
  - They lie in one half of the circle. So sort the arrows by their direction. Then the chosen ones stand next to each other, and you only need to try stretches around the circle.
quiz:
  options: [dynamic-programming, greedy, bits]
  tell: >-
    The arrows that help towards one direction all lie in half of the circle. Sorted by direction, they form one stretch, so there are only few choices to try.
thinking:
  limits: >-
    There are up to 1,000 gusts, so there are 2 to the power of 1,000 choices. But there are only 1,000,000 stretches around the circle, and each one is made from the one before it with one addition.
  slow: >-
    Try all choices of gusts and compute the end point for each one.
  pattern: >-
    Look from the end. For the best end point, every chosen gust helps towards it, and every gust that helps is chosen. This describes the choice by a single direction.
  build: >-
    Sort the arrows by direction, all the way around the circle. Do this with whole numbers. First comes the upper half of the circle, then the lower half, and inside of one half the turn between two arrows decides. Then try each arrow as the first one. Add the next arrows one by one, going on at the beginning after the last one, and note the largest squared distance.
  corners: >-
    The best stretch can go over the end of the sorted list. An arrow that points exactly to the left belongs to the lower half, otherwise it is mixed up with the one that points to the right. One arrow alone can be the best choice. Several arrows can have the same direction.
complexity:
  time: O(n²)
  space: O(n)
  why: There are n first arrows, and from each one up to n arrows are added. Sorting is faster than this.
method:
  name: Sort arrows around the circle
  spot:
    - Arrows are added up in any order
    - The sum should be as long as possible
    - Each arrow is used once or not at all
  steps:
    - Split the circle into an upper and a lower half.
    - Sort by half, then by the turn between two arrows.
    - Try each arrow as the first one.
    - Add the next ones and keep the longest sum.
  why: >-
    Let P be the best end point, and look at any arrow. If it is not chosen but its direction has less than a quarter turn to the direction of P, then adding it would lead further away than P. This cannot be. If it is chosen but has a quarter turn or more to the direction of P, then leaving it out would not bring the balloon nearer. So there is a best choice with exactly the arrows that have less than a quarter turn to some direction. These arrows lie inside of one half of the circle, so they stand next to each other in the sorted circle. The program tries all such stretches, and every other stretch it tries is an allowed choice too.
ways:
  - name: Try all choices
    time: O(2ⁿ)
    note: For about 15 gusts. Good for testing.
  - name: All stretches around the circle
    time: O(n²)
    note: No angle has to be compared with a quarter turn. All stretches are tried anyway.
  - name: Window of half a circle
    time: O(n log n)
    note: Move a window with two fingers that holds the arrows of half a circle. Good for very many gusts.
tips:
  - To compare directions, use the product x1 × y2 - x2 × y1. It is larger than 0 if the second arrow lies to the left of the first one.
  - Compare squared lengths. Then no roots and no rounding are needed.
  - Draw the arrows from one point. Many questions about sums become questions about a half circle.
twists:
  - change: The balloon should get as far as possible to the east.
    then: Take all gusts with x above 0. One direction is given, so nothing has to be tried.
  - change: There are 200,000 gusts.
    then: Use two fingers. For each first arrow, the last fitting one only moves forwards.
  - change: Each gust can also be used in the opposite direction, and all of them must be used.
    then: The possible end points form a shape with many corners. Sort the arrows and walk around its border.
practice:
  name: F - Engines
  url: https://atcoder.jp/contests/abc139/tasks/abc139_f
bug:
  hints:
    - In the samples, no gust points exactly to the left.
    - One gust goes straight to the left and one straight to the right. What is the turn between them? In which order does the broken code put them?
  broken: 'const half = ([x, y]: number[]) => Number(y < 0)'
  fixed: 'const half = ([x, y]: number[]) => Number(y < 0 || (y === 0 && x < 0))'
  why: For two opposite arrows, the turn is 0, as if they had the same direction. The halves must keep them apart, but the broken line puts both into the same half.
---
A balloon floats over the point (0, 0). During the day, `n` gusts of wind come. Gust `i` moves the balloon by `x` to the east and by `y` to the north. Negative numbers mean west and south.

For each gust, the pilot can let the balloon move with it, or hold it in place with an anchor. The pilot wants to end up as far away from the start as possible.

How far can the balloon get? To avoid roots, print the square of the distance. For the point `(a, b)`, this is `a × a + b × b`.

## Input

The first line has `n`. Each of the next `n` lines has `x` and `y` for one gust.

## Output

Print the largest possible square of the distance.

## Limits

- `1 ≤ n ≤ 1,000`
- `x` and `y` are from `-10,000` to `10,000`, and never both `0`
