---
title: Ice blocks
level: medium
topic: greedy
added: 2026-12-29T03:17:00+06:00
summary: Cut one long bar of ice into blocks. Long pieces are hard to cut, so the order of the cuts matters.
time: 2
memory: 256
samples: 2
notes:
  - Cut the bar of 12 into 5 and 7, and then the 7 into 3 and 4. That takes 12 and 7 minutes.
  - First cut the bar of 26 into 11 and 15, then both parts. That takes 26, 11 and 15 minutes.
hints:
  - Try to find a good first cut. It is hard, because there are many. Now think about the last cut. Which two blocks could come from it?
  - Play the film backwards. Then you join blocks, and joining two blocks costs their total length. Which two should be joined first?
  - The two shortest, because the first joined blocks are paid for again and again. Put the new block back to the others, and repeat until one bar is left.
quiz:
  options: [dynamic-programming, binary-search, two-pointers]
  tell: >-
    The order of the steps can be chosen freely, and small things should be handled first, because they are paid for more often. An exchange never makes this choice worse.
thinking:
  limits: >-
    200,000 blocks. Trying all orders is impossible, and even a table over all ranges would be too large. Sorting and one pass is what you have time for.
  slow: >-
    Join the two shortest blocks, then search the whole list for the next two. This is right, but each round reads up to 200,000 lengths.
  pattern: >-
    Each block is paid for in every joining that it is part of. So the total is the length of each block times the number of its joinings. Long blocks should be part of few joinings, and short ones may be part of many. That is why the two shortest go first.
  build: >-
    Sort the blocks. The joined blocks are created in rising order, because each new one is at least as long as the one before. So you have two lists in order, the original blocks and the joined ones. The shortest piece is always at the front of one of them. Take the smaller front twice, join both, and add the result to the end of the second list.
  corners: >-
    With one block, there is nothing to cut, and the answer is `0`. At the beginning, the list of joined blocks is empty, so check that before you compare. The total can be about 3.5 × 10^12, far beyond 32 bits.
complexity:
  time: O(n log n)
  space: O(n)
  why: Sorting takes the most time. After that, each of the n - 1 joinings needs only a few steps.
method:
  name: Join the two smallest
  spot:
    - Things are joined or split two at a time
    - Each step costs the total size
    - Any two pieces may be combined, not only neighbours
  steps:
    - If the task is about splitting, turn it around and join.
    - Take the two smallest pieces and join them.
    - Put the result back, and count its size as the price.
    - Repeat until one piece is left.
  why: >-
    Look at the joinings as a tree, with the blocks at the tips. The deepest tips are paid for most often, and there are always two of them side by side. If the two shortest blocks are not there, swap them with those that are. The total cannot rise, because short blocks move down and long ones move up. So the two shortest can be joined first. After that, the same argument holds for the blocks that are left.
ways:
  - name: Search for the two smallest each time
    time: O(n²)
    note: Up to about 10,000 blocks.
  - name: A heap
    time: O(n log n)
    note: Take two out, put one in. The usual way, and short with a library.
  - name: Sorted blocks and a list of joined ones
    time: O(n log n)
    note: Only the sorting is slow. After that, no heap is needed.
tips:
  - If the first step is hard to find, look at the last one. Many problems are easier backwards.
  - The new pieces come in rising order. That is what makes the second list work without sorting.
  - The same method finds short codes for letters. The size is how often a letter appears, and the depth is the length of its code.
twists:
  - change: Only neighbours can be joined
    then: The two smallest may be far apart, so the argument fails. Solve it for all ranges, with dynamic programming.
  - change: Each joining takes `k` pieces at once
    then: Take the k smallest. Add a few pieces of length zero first, so that the last joining is full.
  - change: Each cut costs the same
    then: The order does not matter at all. There are always `n - 1` cuts.
practice:
  name: Stick Divisions
  url: https://cses.fi/problemset/task/1161
bug:
  hints:
    - In the samples, the joined blocks are never needed before all the others are used.
    - Try the blocks 1, 1, 5 and 9. Which two pieces are the shortest after the first joining?
  broken: 'const take = () => (small < n ? blocks[small++] : joined[next++])'
  fixed: 'const take = () => (small < n && !(joined[next] < blocks[small]) ? blocks[small++] : joined[next++])'
  why: The broken line uses up all original blocks first. But a joined block can be shorter than the next original one, and then it has to go first.
---
A factory makes one long bar of ice, and it has to be cut into `n` blocks. You know the length of each block, and the bar is exactly as long as all blocks together. The blocks may be cut out in any order, and they may lie in the bar in any order.

A saw cuts one piece into two. The longer the piece, the harder it is to handle, so one cut takes as many minutes as the piece is long.

Find the shortest total time to get all blocks.

## Input

The first line has `n`. The second line has the lengths of the blocks.

## Output

Print the shortest total time in minutes.

## Limits

- `1 ≤ n ≤ 200,000`
- Every length is between `1` and `1,000,000`
