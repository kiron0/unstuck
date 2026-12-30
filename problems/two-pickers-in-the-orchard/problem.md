---
title: Two pickers in the orchard
level: medium
topic: dynamic-programming
added: 2026-12-31T05:20:00+06:00
summary: Two pickers walk down an orchard side by side and share the fruit. How much can they pick together at most?
time: 2
memory: 256
samples: 2
notes:
  - The left picker takes 1, 9 and 2, and the right one takes 3, 8 and 7. That is 30.
  - There is only one step, and each picker can reach both trees. They take one each.
hints:
  - Could you first find the best way for one picker, and then the best way for the other one with what is left? Try to find an example where this goes wrong.
  - Both pickers go down at the same speed. So at any moment, they are in the same row. What do you need to know to decide how to go on from there?
  - Only the two columns. Compute for each pair of columns in a row the most fruit so far. It comes from one of nine pairs in the row above.
quiz:
  options: [greedy, graphs, matching]
  tell: >-
    Two walks influence each other only when they meet. If you follow both at the same time, the state stays small, and earlier details do not matter.
thinking:
  limits: >-
    There are up to 100 rows and 100 columns. A single way has about 3 to the power of 99 choices, and two ways have even more. But there are only 100 × 100 pairs of columns in each row, and each comes from 9 pairs. This gives 9,000,000 steps.
  slow: >-
    Try all steps of both pickers, row by row. Each row has 9 choices, so this works for about 6 rows.
  pattern: >-
    What happens below depends only on where the two are now, and not on how they came there. So for each pair of columns, the best total so far is all you have to keep.
  build: >-
    Start in the first row with one picker on the far left and one on the far right. For each next row, go through all pairs of columns a and b. Look at the up to nine pairs above them, and take the best total. Then add the fruit in the columns a and b, but only once if both are the same. After the last row, the largest total is the answer.
  corners: >-
    If both stand at the same tree, its fruit counts once. In the first row, only one pair is possible, so mark all others as impossible, and do not start from them. The pickers must not leave the orchard at the sides. With one row, the answer is the sum of both corners.
complexity:
  time: O(r × c²)
  space: O(c²)
  why: Each row has c × c pairs, and each pair looks at 9 pairs above. Only the last row has to be stored.
method:
  name: Several walkers at the same time
  spot:
    - Two ways through the same grid
    - Shared fields count only once
    - Both move at the same speed
  steps:
    - Describe the state by all places together.
    - Start with the only possible state.
    - Try all steps of all walkers.
    - Count shared fields once.
  why: >-
    Take the best plan and look at any row. The part of the plan above it leads to some pair of columns. If there were a better way to reach this pair, you could replace the upper part, and the rest would still work, because no tree is in both parts. So the best total for each pair is enough. All pairs in a row come from the pairs above by one step of each picker, and there are at most nine of them. So row by row, each entry is right, and the largest one at the end is the best plan.
ways:
  - name: First one picker, then the other
    time: O(r × c)
    note: Wrong. The best single way can take fruit from both sides that two pickers would share better.
  - name: Try all steps
    time: O(9ʳ)
    note: Always right. Good for testing.
  - name: Pairs of columns, row by row
    time: O(r × c²)
    note: Both ways grow together, so meetings are easy to see.
tips:
  - If two walks run at the same time, let them always have the same number of steps. Then one coordinate is the same for both and can be left out.
  - A way there and a way back are also two ways there. This turns many tasks into this one.
  - Use a very small number for impossible states. Then you need no extra check when you take the largest value.
twists:
  - change: There is one picker who walks from one corner to the other and back.
    then: Turn the way back around. Now two pickers start at the same corner, and the state is the number of steps and two rows.
  - change: The pickers must never stand at the same tree.
    then: Skip all pairs with equal columns.
  - change: There are many more than two pickers.
    then: The state gets too large. Use a flow through the orchard, where each step has a price.
practice:
  name: Cherry Pickup II
  url: https://leetcode.com/problems/cherry-pickup-ii/
bug:
  hints:
    - In the samples, it is never useful for both pickers to stand at the same tree.
    - What is counted if both stand at a tree with a lot of fruit?
  broken: 'const fruit = trees[a] + trees[b]'
  fixed: 'const fruit = a === b ? trees[a] : trees[a] + trees[b]'
  why: The broken line counts the fruit of a tree twice if both pickers stand there. The fruit can only be picked once.
---
An orchard has `r` rows with `c` trees each. You know how much fruit hangs on each tree.

Two pickers walk through it from the first row to the last one. One of them starts at the first tree of the first row, and the other one at the last tree of the first row. They walk side by side, so both are always in the same row.

In each step, each picker goes to the next row, to the tree in the same column or in one of the two columns next to it. They pick all fruit from each tree where they stand. If both stand at the same tree, the fruit is still only there once.

How much fruit can they pick together at most?

## Input

The first line has `r` and `c`. Each of the next `r` lines has `c` numbers, the fruit on the trees of one row.

## Output

Print the largest amount of fruit.

## Limits

- `1 ≤ r ≤ 100`
- `2 ≤ c ≤ 100`
- each tree has from `0` to `1,000` pieces of fruit
