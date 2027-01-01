---
title: The sign above the door
level: hard
topic: two-pointers
added: 2027-01-02T03:14:00+06:00
summary: Put the largest possible sign on a row of walls. It must cover the wall with the door. How large can it be?
time: 1
memory: 256
samples: 2
notes:
  - The sign covers the walls 1 to 5, and the lowest of them has the height 2. So the area is 5 × 2 = 10. With the walls 1 to 3, it would be 3 × 3 = 9.
  - The sign covers all three walls, and the lowest one has the height 2.
hints:
  - The sign always covers the door. So begin with just this one wall, and make the sign wider step by step. Which two walls can come next?
  - You want to keep the sign high for as long as possible. So which of the two walls do you take?
  - Each step adds one wall, and the height is the lowest wall so far. Compute the area after each step. Why is no better sign missed?
quiz:
  options: [stacks, binary-search, greedy]
  tell: >-
    A stretch must hold a fixed place, and it can only grow to the left or to the right. So two ends move outwards, and each step has just two choices.
thinking:
  limits: >-
    There are up to 200,000 walls. All stretches around the door can be 10,000,000,000, so they cannot all be checked. Each wall may be added once.
  slow: >-
    Try all left ends and all right ends, and find the lowest wall of each stretch.
  pattern: >-
    For a fixed width, only the height counts. Going to the higher neighbour first keeps the height as large as possible for each height level.
  build: >-
    Start with both ends at the door, and with the height of this wall. Repeat until all walls are covered. Look at the walls next to both ends, and use 0 for a wall that does not exist. Move to the higher one. Update the height to the smaller one of the old height and the new wall. Multiply by the width, and keep the largest area.
  corners: >-
    The door can be at the left or at the right end, and then only one side can grow. If both neighbours have the same height, any of them is fine. A wider sign can be better even if it is much lower, so do not stop early. The area can be larger than usual whole numbers in some languages.
complexity:
  time: O(n)
  space: O(1)
  why: Each step covers one more wall.
method:
  name: Grow from the fixed place to the better side
  spot:
    - A stretch must contain a given place
    - The smallest value counts
    - Wider is better, lower is worse
  steps:
    - Start with the given place alone.
    - Compare both neighbours.
    - Take the better one.
    - Check the value after each step.
  why: >-
    Take the best sign, and let h be its height. All walls under it have at least the height h. Now look at how the two ends move. As long as they have not left the best stretch, at least one of the two neighbours still belongs to it, unless the whole stretch is covered. So this neighbour has at least the height h. A wall lower than h is never the higher one of the two, so it is not taken before the whole best stretch is covered. At the moment when the stretch is covered for the first time, all covered walls have at least the height h, and the width is at least the best width. So the area at this moment is at least as large as the best one.
ways:
  - name: All ends
    time: O(n²)
    note: Fix the left end, and move the right end while you keep the lowest wall. Good for testing.
  - name: Nearest lower wall on both sides
    time: O(n)
    note: For each wall as the lowest one, a stack gives the widest stretch. Only the stretches with the door count. This needs more memory.
  - name: Grow from the door
    time: O(n)
    note: Two ends and a few numbers.
tips:
  - If a stretch must hold a fixed place, start there and grow outwards.
  - When you have two choices, ask which one can never hurt. Here it is the higher wall.
  - Use a value like 0 for a neighbour that does not exist. Then the edges need no extra code.
twists:
  - change: The sign does not have to cover the door.
    then: This is the question about the largest rectangle under a chart. Use a stack with growing heights.
  - change: The sum of the walls counts and not the lowest one.
    then: All numbers are positive, so take the whole row. With negative numbers, find the best part on each side alone.
  - change: The sign must have a fixed width.
    then: Move a window of this width over the door, and keep the lowest wall with a queue that stays sorted.
practice:
  name: Maximum Score of a Good Subarray
  url: https://leetcode.com/problems/maximum-score-of-a-good-subarray/
bug:
  hints:
    - In the samples, it does no harm to go to the left first.
    - Try the heights 1, 5 and 5 with the door at wall 2. Which wall should the sign cover next?
  broken: 'const goLeft = first > 0'
  fixed: 'const goLeft = (heights[first - 1] ?? 0) > (heights[last + 1] ?? 0)'
  why: The sign must grow to the higher side. The broken line always goes to the left first, and a low wall there makes the sign low too early.
---
A house front is made of `n` walls next to each other. Each one is 1 metre wide, and they have different heights. In wall `d`, there is a door.

You want to paint one large sign. It is a rectangle that begins at the ground, and it covers some walls next to each other from side to side. It can only be as high as the lowest wall that it covers. And it must cover the wall with the door.

What is the largest possible area of the sign?

## Input

The first line has `n` and `d`. The second line has the `n` heights of the walls in metres.

## Output

Print the largest area.

## Limits

- `1 ≤ d ≤ n ≤ 200,000`
- each height is from `1` to `1,000,000`
