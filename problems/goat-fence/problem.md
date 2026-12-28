---
title: Goat fence
level: medium
topic: geometry
added: 2026-12-28T21:42:00+06:00
summary: Pull a rope around all posts of a goat meadow. Find the area inside and the posts that the rope touches.
time: 2
memory: 256
samples: 2
notes:
  - The rope runs around the four outer posts. The post at 2 2 stands inside. The area is 13.5, so twice the area is 27.
  - All three posts are corners of the triangle.
hints:
  - The rope never bends inwards. If you walk along it, what do you do at every post?
  - Sort the posts from left to right and go along the lower side. If the last step would turn to the right, the post before it was wrong. Remove it and check again.
  - Do the same on the way back for the upper side. One small formula tells you whether three posts turn left, turn right or lie on one line.
quiz:
  options: [stacks, greedy, number-theory]
  tell: >-
    You want the tightest outline around many points. This is the convex hull. A single formula, the cross product, decides every turn and also gives the area.
thinking:
  limits: >-
    100,000 posts. Sorting is fine. Testing every pair of posts as a side of the fence gives 5 billion pairs, each with a look at all other posts.
  slow: >-
    Start at the leftmost post and look for the next one by comparing all others. That is fine for a triangle. But when many posts stand on the outline, every step looks at all of them again.
  pattern: >-
    Sorted from left to right, the outline has a lower and an upper side, and each side is one pass. New posts can only make the last few decisions wrong. So keep the outline as a stack and repair its end.
  build: >-
    For each post in order, remove the last post of the side while the last two and the new one turn right. Then add the new post. Go through the posts once forwards and once backwards. The area comes from adding up `x1 × y2 - x2 × y1` along the outline.
  corners: >-
    The rope also touches posts that stand on a straight side, so a straight line is not a reason to remove a post. If all posts are on one line, both sides are the same, and each post must still be counted once. Twice the area is always a whole number.
complexity:
  time: O(n log n)
  space: O(n)
  why: Sorting takes the most time. Every post is added and removed at most once per side.
practice:
  name: Convex Hull
  url: https://cses.fi/problemset/task/2195
bug:
  hints:
    - In the samples, the rope bends at every post that it touches. Does it have to?
    - Three posts stand in one line along the rope. What does the formula give, and what happens to the middle one?
  broken: while (side.length > 1 && turn(side[side.length - 2], side[side.length - 1], post) <= 0) side.pop()
  fixed: while (side.length > 1 && turn(side[side.length - 2], side[side.length - 1], post) < 0) side.pop()
  why: A result of `0` means that the three posts lie on one line. The broken line throws the middle one away. The area stays right, but the rope touches that post too.
---
A farmer has put `n` posts into a meadow. Now the farmer pulls a rope around all of them, as tight as possible, so that every post is inside or touches the rope.

Find the area inside the rope and the number of posts that the rope touches.

## Input

The first line has `n`. Each of the next `n` lines has `x` and `y`, the position of one post.

## Output

Print two numbers: **twice** the area, and the number of posts that the rope touches. If all posts stand on one line, the area is `0` and the rope touches all of them.

## Limits

- `3 ≤ n ≤ 100,000`
- `x` and `y` are between `-1,000,000` and `1,000,000`
- No two posts stand in the same place
