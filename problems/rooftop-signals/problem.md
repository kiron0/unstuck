---
title: Rooftop signals
level: medium
topic: stacks
added: 2026-12-28T15:00:00+06:00
summary: Two roofs can connect when everything between them is lower. Count the connections.
time: 2
memory: 256
samples: 2
notes:
  - Four pairs are neighbours. The others are 4 with 3, 4 with 5, and 3 with 5.
  - Every roof hides the ones behind it, so only neighbours connect.
hints:
  - Walk from left to right. When you reach a new roof, which earlier roofs can still matter to anyone after it?
  - If a new roof is taller than an earlier one, that earlier roof is hidden from everything further right. You can forget it.
  - Keep the roofs that still matter in a stack, tallest at the bottom. For each new roof, every lower roof you pop is one connection, and the first roof that is not lower is one more.
quiz:
  options: [two-pointers, fenwick-trees, greedy]
  tell: >-
    A taller roof hides every lower roof before it, for good. When new items make old ones useless, keep the useful ones in a stack.
thinking:
  limits: >-
    200,000 roofs, so checking all pairs is out. The answer itself is small, though: it stays below `2n`. That hints at a way to count each connection once.
  slow: >-
    From each roof, walk right until something is at least as tall. In a wide valley you cross the same low roofs again and again, long after they stopped mattering.
  pattern: >-
    The moment a taller roof appears, every lower roof before it is hidden from the future. Throw those away, and the remaining heights fall from left to right. That is a stack.
  build: >-
    For each new roof, pop every lower roof and count one connection for each. When the popping stops, the roof on top is at least as tall and connects too. Nothing deeper can, because the top blocks it.
  corners: >-
    Two roofs of equal height connect, but then the newer one blocks the older one. So the new roof takes its place, and the stack never holds two equal heights in a row.
complexity:
  time: O(n)
  space: O(n)
  why: Every roof is pushed at most once and popped at most once.
method:
  name: Forget what is hidden
  spot:
    - You compare each item with the next larger one
    - A new item makes older ones useless for good
    - You count what can see each other
  steps:
    - Go from left to right with a stack of items that can still be seen.
    - Take off every item that is lower than the new one, and handle it.
    - What is on top now is the nearest one that is not lower. Handle it too.
    - Decide what happens to equal items, then put the new one on the stack.
  why: >-
    The stack holds exactly the roofs that a roof further right could still connect to. Everything else has something at least as tall between it and the future. When a new roof comes, it connects to each lower one on the stack, since only lower roofs lie between them, and to the first one that is not lower. That one blocks the rest.
ways:
  - name: Test every pair
    time: O(n²)
    note: Up to about 20,000 roofs.
  - name: A stack
    time: O(n)
    note: Every roof goes on and off at most once.
tips:
  - Write one sentence about the stack, such as "heights fall from bottom to top, no two are equal". Check it after each step.
  - Test equal heights first. Most wrong solutions pass everything else.
  - One `while` in a loop does not mean `n²`. Count how often an item can leave the stack.
twists:
  - change: The next taller roof for each roof
    then: It is the roof that takes it off the stack. Store positions, not heights.
  - change: Equal roofs do not block each other
    then: Keep one entry for each height on the stack, with a counter.
  - change: The roofs form a circle
    then: Go around twice, or start at the tallest roof.
practice:
  name: Maximum Xor Secondary
  url: https://codeforces.com/problemset/problem/280/B
  rating: 1800
bug:
  hints:
    - All heights in the samples are different. Try `2 2 3`.
    - After two equal roofs connect, can the older one still see anything new?
  broken: roofs.push(height)
  fixed: if (roofs.at(-1) !== height) roofs.push(height)
  why: An older roof of the same height is blocked by the newer one. If both stay on the stack, the next taller roof counts a connection with each of them.
---
A radio club puts antennas on `n` roofs along a straight street. Two roofs can connect when every roof between them is **strictly lower** than both. Neighbouring roofs have nothing between them, so they always connect.

Count the pairs of roofs that can connect.

## Input

The first line has `n`. The second line has the `n` heights, from west to east.

## Output

Print the number of pairs.

## Limits

- `1 ≤ n ≤ 200,000`
- Every height is between `1` and `1,000,000,000`
