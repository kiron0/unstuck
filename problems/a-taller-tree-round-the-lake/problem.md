---
title: A taller tree round the lake
level: medium
topic: stacks
added: 2026-12-30T17:30:00+06:00
summary: Trees stand in a ring around a lake. From each tree, how many trees further is the first one that is taller?
time: 1
memory: 256
samples: 2
notes:
  - From the tree with height 2, the next one is already taller. From the tree with height 7, the bird flies past 3 and 5 and then comes to tree 1. Nothing is taller than 8.
  - The two trees with height 4 are equally high, so they do not help each other. Both birds fly to tree 1.
hints:
  - Forget the ring first. The trees stand in a line, and you walk from left to right. Which trees are still waiting for a taller one?
  - The waiting trees never get taller from the first to the last one. So when a new tree comes, it helps the last ones first. This is a stack.
  - In a ring, a tree near the end can find its taller tree near the start. So walk around twice. In the second round, no new trees start waiting.
quiz:
  options: [two-pointers, binary-search, greedy]
  tell: >-
    For each item, you look for the next larger one. The items that wait for an answer form a stack, because the newest one is always the smallest.
thinking:
  limits: >-
    There are up to 200,000 trees. If each bird walks around on its own, there can be 40,000,000,000 steps. You need about one or two walks for all of them together.
  slow: >-
    For each tree, walk on until a taller one comes or the round is over. It is slow when the trees get smaller and smaller.
  pattern: >-
    Many birds ask the same new tree. If it is taller than the last waiting tree, it answers this one for good. If it is not, it cannot help any tree that has been waiting longer either, because those are at least as tall.
  build: >-
    Keep a stack with the places of the waiting trees. Walk along the ring twice. For each tree, look at the top of the stack. While the waiting tree there is smaller, its answer is the number of steps between the two, and it leaves the stack. In the first round, put the new tree on the stack too. Trees that still wait at the end get -1.
  corners: >-
    Trees of equal height are not taller, so they do not help each other. With one tree, the answer is -1. The tallest trees never get an answer, even after two rounds.
complexity:
  time: O(n)
  space: O(n)
  why: Each tree goes onto the stack once and leaves it at most once, and the two rounds have 2 × n steps.
method:
  name: Waiting stack, two rounds
  spot:
    - The next larger or smaller item is wanted
    - It is wanted for all items at once
    - The end of the list is joined to its start
  steps:
    - Keep the places that still wait on a stack.
    - Let each new item answer all smaller ones at the top.
    - Add the new item only in the first round.
    - Give the rest the answer for nothing found.
  why: >-
    At any moment, the heights on the stack never grow from the bottom to the top, because each new tree first removes all smaller ones. So if the top is not smaller than the new tree, nothing below it is either. This means that a tree is removed by the very first taller tree that comes after it. After its place in the first round, the walk passes all other trees once more before the second round ends. So a taller tree is always met if there is one, and the number of steps is always less than n.
ways:
  - name: Walk on from each tree
    time: O(n²)
    note: Fine for a few thousand trees and good for testing.
  - name: Start at the tallest tree
    time: O(n)
    note: Turn the ring so that a tallest tree comes last. Then one round with the stack is enough.
  - name: Two rounds with a stack
    time: O(n)
    note: No search for the tallest tree is needed.
tips:
  - Store places on the stack, not heights. From a place, you get the height and also the distance.
  - A ring often becomes easy when you write the list twice, or when you use the remainder of the place.
  - "Say in one sentence who is waiting on the stack. If you cannot say it, the code will not be right either."
twists:
  - change: Look for the first smaller tree.
    then: Turn the comparison around. The heights on the stack then never fall.
  - change: Look for the second taller tree.
    then: Use a second stack. Trees that have found their first taller tree wait there for the next one.
  - change: The heights change between the questions.
    then: A stack is not enough. Use a tree of ranges with the largest height and walk down to the first one that is taller.
practice:
  name: Next Greater Element II
  url: https://leetcode.com/problems/next-greater-element-ii/
bug:
  hints:
    - In the samples, the tallest tree is tree 1.
    - Try the heights 2, 5 and 4. Where does the last bird have to fly?
  broken: 'for (let i = 0; i <= n; i++) {'
  fixed: 'for (let i = 0; i < 2 * n; i++) {'
  why: The broken line stops when it comes back to tree 1. A bird near the end of the list may have to fly past tree 1 and find its taller tree later. So the walk must go around a second time.
---
`n` old trees stand in a ring around a lake. A bird sits on each of them. Every bird wants a better view, so it looks for a taller tree.

The birds fly along the shore, always in the same direction, from tree 1 to tree 2 and so on. After tree `n` comes tree 1 again. Each bird stops at the first tree that is taller than its own one.

For each tree, find out how many trees further its bird has to fly.

## Input

The first line has `n`. The second line has the heights of the `n` trees in their order around the lake.

## Output

Print `n` numbers. For each tree, print how many trees further the first taller one is, or `-1` if no tree is taller.

## Limits

- `1 ≤ n ≤ 200,000`
- each height is from `1` to `1,000,000,000`
