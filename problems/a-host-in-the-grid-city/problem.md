---
title: A host in the grid city
level: medium
topic: geometry
added: 2026-12-30T18:30:00+06:00
summary: Friends live at street corners of a city with straight streets. At whose home is the longest walk as short as possible?
time: 1
memory: 256
samples: 2
notes:
  - The walk from the second home to the first one is 2 + 1 = 3 blocks long, and to the third one it is 3 + 3 = 6 blocks. From both other homes, the longest walk has 9 blocks.
  - Both walks have 7 blocks, so the friend with the smaller number is the host.
hints:
  - For one home, the walk to a friend has a part along x and a part along y. What makes it hard to find the longest walk without looking at all friends?
  - The length of a walk is the largest of four numbers without any absolute values, for example the difference of the sums x + y. Which friends can be farthest for each of the four?
  - Only the smallest and the largest sum x + y and the smallest and the largest difference x - y matter. Find these four numbers once. Then each home needs only four subtractions.
quiz:
  options: [shortest-paths, greedy, segment-trees]
  tell: >-
    The distance is the sum of the steps along two directions. When you turn the city by 45 degrees, it becomes the larger one of two simple differences.
thinking:
  limits: >-
    There are up to 200,000 friends, so there are about 20,000,000,000 pairs. For each home, the longest walk must be found in a few steps.
  slow: >-
    Work out all walks from each home and keep the longest one. This is fine for up to about 5,000 friends.
  pattern: >-
    Absolute values make it hard to separate two homes. But the larger one of t and -t is the absolute value of t. So the walk is the largest of four simple differences, and in each one, the two homes stand apart.
  build: >-
    For each home, compute the sum x + y and the difference x - y. Keep the smallest and the largest of both among all friends. The longest walk from a home is the largest of these four numbers. The largest sum minus its own sum, its own sum minus the smallest sum, and the same two for the difference. Go through all homes and keep the first one with the smallest result.
  corners: >-
    The difference x - y can be negative. Two friends can live at the same corner. The longest walk can be 0 if all friends live there. If several homes are equally good, the first one counts.
complexity:
  time: O(n)
  space: O(n)
  why: The four border values need one walk through the list, and each home then needs a fixed number of steps.
method:
  name: Sums and differences instead of absolute values
  spot:
    - The distance is made of steps along x and along y
    - The farthest point is wanted
    - There are too many pairs
  steps:
    - Turn each point into the sum and the difference of x and y.
    - Find the smallest and the largest of both.
    - For each point, compare it with these four values.
  why: >-
    The walk between two homes is |a| + |b|, where a and b are the steps along x and y. This is the largest of a + b, a - b, b - a and - a - b, because one of them has the right sign for both parts, and the others are not larger. Now a + b is the difference of the two sums x + y, and a - b is the difference of the two values x - y. For a fixed home, each of the four is largest for a friend with the smallest or the largest sum or difference. So the four border values give the longest walk exactly.
ways:
  - name: Compare all pairs
    time: O(n²)
    note: Good for testing and for small groups.
  - name: Four border values
    time: O(n)
    note: Short and exact, only with whole numbers.
tips:
  - "Remember this rule: |a| + |b| is the larger one of |a + b| and |a - b|. It turns up in many tasks with grids."
  - Draw all corners that are 3 blocks away from one point. You get a square that stands on its corner. Turned by 45 degrees, it is a normal square.
  - With three directions, there are eight sign patterns, and half of them are enough. The idea stays the same.
twists:
  - change: The party can be at any corner, not only at a home.
    then: The best place is in the middle of the borders of the sums and differences. Check that it is a real corner, because the sum and the difference must be both even or both odd.
  - change: Make the sum of all walks as short as possible.
    then: The two directions are separate now. Take the middle value of all x and the middle value of all y.
  - change: Friends move in and out of the city.
    then: Keep the sums and the differences in two sorted structures that give the smallest and the largest value.
practice:
  name: Dist Max
  url: https://atcoder.jp/contests/abc178/tasks/abc178_e
bug:
  hints:
    - In the samples, a friend with a larger x never has a smaller y.
    - Two friends live at 1 9 and 9 1. How long is the walk, and how large is the difference of their sums?
  broken: 'return Math.max(sums[1] - sum, sum - sums[0])'
  fixed: 'return Math.max(sums[1] - sum, sum - sums[0], gaps[1] - gap, gap - gaps[0])'
  why: The sums only show walks where both coordinates grow together. If one friend lives in the north west and another one in the south east, their sums can be equal, although they are far apart. The differences x - y cover these walks.
---
In a new city, all streets run from north to south or from west to east. `n` friends live there, each one at a street corner. The corner with the coordinates `x` and `y` is `x` blocks east and `y` blocks north of the city gate.

The friends plan a party at the home of one of them. Everybody walks there along the streets. So a walk is as many blocks long as the difference in `x` and the difference in `y` together.

Nobody should have to walk too far. For each home, look at the friend with the longest walk to it. Choose the home where this longest walk is as short as possible.

## Input

The first line has `n`. Each of the next `n` lines has two numbers `x` and `y`, the home of one friend.

## Output

Print two numbers, the number of the friend who should be the host, and the longest walk to this home in blocks. The friends are numbered from 1 in the order of the input. If several homes are equally good, print the smallest number.

## Limits

- `2 ≤ n ≤ 200,000`
- `0 ≤ x, y ≤ 1,000,000,000`
