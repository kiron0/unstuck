---
title: Two towers of the same height
level: hard
topic: dynamic-programming
added: 2027-01-01T17:14:00+06:00
summary: Build two towers of the same height from given blocks. Some blocks may be left over. How high can they be?
time: 2
memory: 256
samples: 2
notes:
  - One tower gets the block 6, and the other one gets 1, 2 and 3. Both are 6 high, and no block is left.
  - Both towers get one block of height 3. The block 2 is left over.
hints:
  - Each block has three choices, and with many blocks this is far too much. Put the blocks down one after the other. What do you have to know about the two towers to go on?
  - The two heights would be enough, but there are many pairs. Suppose two situations have the same difference between the towers. Which of them is better for everything that follows?
  - For each difference, remember only the largest possible height of the lower tower. A new block can stay away, go onto the higher tower, or go onto the lower one. What happens to the difference and to the lower height?
quiz:
  options: [greedy, backtracking, two-pointers]
  tell: >-
    Two groups should be equal, and items may be left out. Only the difference between the groups matters for the rest, so one best value for each difference is enough.
thinking:
  limits: >-
    There are up to 100 blocks, and all heights together are at most 20,000. All choices would be 3 to the power of 100. A table over the differences has 20,001 entries, and each block goes through it once. This is about 2,000,000 steps.
  slow: >-
    For each block, try the left tower, the right tower and no tower.
  pattern: >-
    What comes later depends only on how far apart the towers are. So all situations with the same difference can be compared, and only the highest one is kept.
  build: >-
    Start with difference 0 and height 0. For a block of height h and a difference d with the lower height b, there are two new situations. On the higher tower, the difference becomes d + h, and the lower height stays b. On the lower tower, the difference becomes the distance between d and h. The lower height grows by h or by d, whichever is smaller, because the lower tower can overtake the other one. The answer is the height for difference 0.
  corners: >-
    The answer can be 0, for example with only one block. When the block is higher than the difference, the other tower becomes the lower one. A block must not be used twice, so write into a new table. Differences that cannot happen need their own mark.
complexity:
  time: O(n × S)
  space: O(S)
  why: S is the sum of all heights. Each block goes through all differences once.
method:
  name: Best height for each difference
  spot:
    - Two groups should have the same sum
    - Items can also be left out
    - The sum of all items is not too large
  steps:
    - Keep the best lower height for each difference.
    - Let the item stay away.
    - Put it on the higher side.
    - Put it on the lower side.
    - Read the answer at difference 0.
  why: >-
    Take two situations after the same blocks and with the same difference. Whatever is done with the later blocks, both end with the same difference again, and both lower towers grow by the same amount. So the situation with the larger lower height is never worse, and the other one can be forgotten. Every way to place a block is one of the three choices, so the table sees all possible towers. In the end, difference 0 means that both are equally high, and the table holds the largest such height.
ways:
  - name: Try all three choices
    time: O(3ⁿ)
    note: Only for about 12 blocks. Good for testing.
  - name: Meet in the middle
    time: O(3^(n/2))
    note: Good for 20 blocks with gigantic heights, when a table would be too large.
  - name: Table over the differences
    time: O(n × S)
    note: Best when the sum is small, even with many blocks.
tips:
  - If you need two sums, ask if their difference and one of them say enough.
  - Draw the two towers for a low block and for a high block. Then the rule with the smaller one of h and d is easy to see.
  - Write -1 for a difference that is not possible, and skip it. A 0 would pretend that it can happen.
twists:
  - change: Every block must be used.
    then: Then each tower needs half of the whole sum. Ask only if this sum can be reached.
  - change: Three towers of the same height are needed.
    then: Use two differences at once. The table becomes much larger, so the sum must be small.
  - change: The two towers may differ by at most x.
    then: Use the same table, and take the best height among the differences from 0 to x.
practice:
  name: Tallest Billboard
  url: https://leetcode.com/problems/tallest-billboard/
bug:
  hints:
    - In the samples, no block is put onto the lower tower while the difference is larger than this block, at least not in a way that changes the answer.
    - One tower is 5 high and the other one is empty. Now a block of height 1 goes onto the empty place. How high is the lower tower then?
  broken: 'keep(next, Math.abs(d - h), best[d] + d)'
  fixed: 'keep(next, Math.abs(d - h), best[d] + Math.min(d, h))'
  why: If the block is smaller than the difference, the lower tower grows only by the block. The broken line lets it grow up to the top of the higher one.
---
A child has `n` wooden blocks with different or equal heights. The child wants to build two towers of exactly the same height. Each block can be used once, in one of the towers, or stay in the box.

How high can the two towers be?

## Input

The first line has `n`. The second line has the `n` heights of the blocks.

## Output

Print the largest possible height of each tower, or `0` if two towers of the same height are not possible.

## Limits

- `1 ≤ n ≤ 100`
- each height is at least `1`
- all heights together are at most `20,000`
