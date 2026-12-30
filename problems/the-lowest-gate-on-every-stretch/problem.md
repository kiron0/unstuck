---
title: The lowest gate on every stretch
level: hard
topic: stacks
added: 2026-12-30T15:30:00+06:00
summary: Gates of different heights stand along a road. Add up the lowest gate of every possible stretch.
time: 1
memory: 256
samples: 2
notes:
  - The single gates give 3 + 5 + 2, the two pairs give 3 and 2, and all three gates together give 2. That is 17.
  - Four stretches begin at the first gate and have 1 as their lowest gate. Three begin at the second one, and so on. That is 4 × 1 + 3 × 2 + 2 × 3 + 1 × 4.
hints:
  - Do not look at each stretch on its own. Look at all stretches that end at the same gate, and at the sum of their lowest gates.
  - When the next gate is added, all these stretches get longer by one. Which of their lowest gates change, and to what?
  - Only lowest gates that are higher than the new gate change, and they all become equal to the new gate. If you keep the lowest gates in groups of equal height, the high ones are always at the end of your list.
quiz:
  options: [two-pointers, dynamic-programming, heaps]
  tell: >-
    Each new gate replaces all higher ones before it, and those are always the newest ones on your list. Taking from the end where you also add is a stack.
thinking:
  limits: >-
    There are up to 200,000 gates and so 20,000,100,000 stretches. You cannot even visit each stretch once, so they must be counted in groups.
  slow: >-
    For each first gate, walk to the right and remember the lowest gate so far. That is right, but it visits each stretch.
  pattern: >-
    From one last gate to the next, the lowest gates change in a very orderly way. Going back from the last gate, they only get lower. So the high ones are together at the end, and a new gate pushes them down all at once.
  build: >-
    Keep a stack of groups. Each group has a height and the number of stretches with this lowest gate. Also keep the sum over all groups. For a new gate, start with a width of 1 for the stretch with this gate alone. As long as the group on top is at least as high as the gate, remove it, subtract its part from the sum, and add its number to the width. Then push the new group and add its part. After each gate, add the sum to the answer.
  corners: >-
    When a group is removed, all of its stretches move to the new group, not only one. Gates of the same height must not be counted twice, and joining equal groups takes care of that. The answer can be about 200,000,000,000,000 and needs more than 32 bits.
complexity:
  time: O(n)
  space: O(n)
  why: Each gate makes one group, and each group is removed at most once. So all steps together are at most about two for each gate.
method:
  name: Groups on a rising stack
  spot:
    - Something is added up over all stretches
    - The smallest or largest value of each stretch counts
    - A new value covers higher ones before it
  steps:
    - Fix the last item and look at all stretches that end there.
    - Keep equal results in groups with a counter.
    - Let the new item swallow all groups that it changes.
    - Keep the sum up to date and add it to the total.
  why: >-
    Look at the stretches that end at one gate, from the shortest to the longest. Their lowest gates never get higher, because a longer stretch contains all gates of the shorter one. So equal values stand together, and the values form a stack that rises to the top. A new gate changes exactly the values above its own height, which are the groups on top, and sets them to its height. All other groups stay. So after each step, the stack and the sum are right again, and every stretch is added exactly once, at its last gate.
ways:
  - name: Walk from each first gate
    time: O(n²)
    note: Good for testing and for up to about 10,000 gates.
  - name: Groups on a rising stack
    time: O(n)
    note: One walk with a running sum.
  - name: Count for each gate where it is the lowest
    time: O(n)
    note: Find the next lower gate on both sides and multiply the two distances. On one side, equal gates must stop the search too.
tips:
  - With the last way, decide once on which side equal gates stop you. If both sides do the same, equal gates are counted twice or not at all.
  - Test with rows where all gates are equal. The answer is then the height times the number of stretches.
  - The same stack with turned comparisons gives the highest gates. The difference of both sums is the sum of all ranges.
twists:
  - change: You want the sum of the highest gate minus the lowest gate over all stretches.
    then: Do it once for the highest and once for the lowest gates, and subtract.
  - change: Only stretches with at most k gates count.
    then: Count for each gate how many of these stretches have it as the lowest one. The distances to both sides are then cut at k.
  - change: The lowest gate is multiplied by the sum of the stretch.
    then: Use the borders of each gate and totals of running totals.
practice:
  name: Sum of Subarray Minimums
  url: https://leetcode.com/problems/sum-of-subarray-minimums/
bug:
  hints:
    - In the samples, each group that is removed stands for only one stretch.
    - Think of the gates 5, 3 and 2. How many stretches does the group with height 3 stand for when the last gate comes?
  broken: width++
  fixed: width += group.width
  why: The broken line counts one stretch for each group that is removed. But a group can stand for many stretches, because it has swallowed others before. All of them get the new gate as their lowest one, so its whole width must be added.
---
Along a road, there are `n` gates that hang over the lane. A lorry that uses a part of the road must fit under the lowest gate on this part.

A planner wants one number for the whole road. For each stretch of gates that stand one after another, take the height of the lowest gate. A stretch can also be a single gate or the whole road. Then add up all these heights.

## Input

The first line has `n`. The second line has the heights of the `n` gates, in the order in which they stand.

## Output

Print the sum of the lowest gates over all stretches.

## Limits

- `1 ≤ n ≤ 200,000`
- each height is from `1` to `10,000`
