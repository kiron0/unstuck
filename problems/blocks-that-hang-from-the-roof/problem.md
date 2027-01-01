---
title: Blocks that hang from the roof
level: hard
topic: union-find
added: 2027-01-02T05:14:00+06:00
summary: Blocks hold on to each other under a roof. You knock them out one by one. How many others fall each time?
time: 2
memory: 256
samples: 2
notes:
  - Without the block in row 2, the three blocks in row 3 have no connection to the roof any more, so they fall. Later, the block in row 1 is knocked out, and nothing else is there that could fall.
  - The place in row 1 is empty, so nothing happens. The second hit takes the right block in row 2. The left one still hangs from row 1, so it stays.
hints:
  - After each hit, you could search from the roof to see what still hangs. Why is this too slow? And what is hard about groups that break apart?
  - Groups that grow together are much easier. Can you look at the hits in another order?
  - Take out all blocks that are ever hit. Then put them back, from the last one to the first one. How many blocks are linked with the roof before and after you put one back?
quiz:
  options: [graphs, trees, stacks]
  tell: >-
    Groups break apart, but if you go backwards in time, they only grow together. Joining groups and asking for their size is fast.
thinking:
  limits: >-
    There are up to 40,000 squares and 40,000 hits. A search over the whole grid after each hit takes up to 1,600,000,000 steps.
  slow: >-
    After each hit, walk from the roof over all blocks that are linked, and take out all others.
  pattern: >-
    Taking away is hard, and putting back is easy. So go through the hits backwards, and keep the groups with their sizes.
  build: >-
    Go through the hits once, and take out the block if it is still there. Remember for which hits there really was a block. Now join all blocks that are left with their neighbours, and the ones in the first row also with a point for the roof. Then go backwards. For each hit with a block, note the size of the roof group. Put the block back, and join it with its neighbours and maybe with the roof. The roof group has grown by the block itself and by all blocks that hang on it. So the number of falling blocks is the growth minus 1.
  corners: >-
    A hit can go to an empty place or to a place that was hit before. The block may have fallen earlier, and then the roof group does not grow at all, so the answer is 0 and not -1. The block that is hit does not count as a falling one.
complexity:
  time: O(h × w + q)
  space: O(h × w + q)
  why: Each block is joined with at most four neighbours and the roof, and each join takes almost no time.
method:
  name: Go backwards and join
  spot:
    - Things are only taken away
    - After each step, a question about groups
    - All steps are known from the beginning
  steps:
    - Do all removals first.
    - Join what is left.
    - Undo the removals from the last one to the first one.
    - Compare the size before and after.
  why: >-
    Let us first forget that blocks fall, and only take out the blocks that are hit. At each moment, a block hangs if and only if it is linked with the roof over blocks that were not hit yet. A block that is not linked any more has fallen, and since blocks are never added, it can never be linked again. So at each moment, the roof group holds exactly the blocks that still hang in the real game. The difference of the sizes before and after a hit is the hit block and everything that falls with it. Going backwards, we see the same groups at the same moments, only in the other order. If the hit block had fallen before, it was not in the roof group on either side of the hit, so the difference is 0.
ways:
  - name: Search after each hit
    time: O(q × h × w)
    note: Simple and good for testing.
  - name: Search from the neighbours only
    time: O(q × h × w)
    note: Look at the four neighbours of the hit block. This is faster in many cases, but not for long thin shapes that stay on the roof.
  - name: Backwards with groups
    time: O(h × w + q)
    note: The groups only ever grow.
tips:
  - If things are only taken away and all steps are known, try going backwards.
  - Something like a roof, a border or the ground can be one more point that is joined with many others.
  - Keep the size at the leader of each group. Then a question for the size is one look.
twists:
  - change: Blocks are also added in between.
    then: Going backwards is not enough any more, because then adding becomes taking away. Halve the time and undo joins.
  - change: Each block has a weight, and the falling weight is asked.
    then: Keep the sum of the weights for each group in place of the number.
  - change: Blocks can also hold on to the left and the right wall.
    then: Join the blocks of the first and the last column with the roof point too.
practice:
  name: Bricks Falling When Hit
  url: https://leetcode.com/problems/bricks-falling-when-hit/
bug:
  hints:
    - In the samples, no hit goes to a block that has fallen before.
    - Try three blocks below each other. Hit the one in the middle first, and then the lowest one. How many blocks fall at the second hit?
  broken: 'fallen.push(size[find(roof)] - before - 1)'
  fixed: 'fallen.push(Math.max(0, size[find(roof)] - before - 1))'
  why: If the block had fallen before, the group at the roof does not grow, and the growth minus 1 is -1. Nothing falls then, so the answer must be 0.
---
Under a roof, there are blocks in a grid with `h` rows and `w` columns. Row `1` is directly under the roof.

A block hangs if it is in row `1`, or if one of its neighbours hangs. The neighbours are the blocks directly above, below, to the left and to the right. At the start, all blocks hang. As soon as a block does not hang any more, it falls down and is gone.

You have a long stick, and hit `q` places one after the other. If there is a block at this place, you knock it out. Then other blocks may fall. If there is no block at this place any more, nothing happens.

How many blocks fall after each hit? The block that you knock out yourself does not count.

## Input

The first line has `h`, `w` and `q`. Then `h` lines follow with `w` characters each. `#` is a block, and `.` is an empty place. Then `q` lines follow with the row and the column of each hit.

## Output

Print the number of falling blocks for each hit on its own line.

## Limits

- `1 ≤ h, w ≤ 200`
- `1 ≤ q ≤ 40,000`
- the same place can be hit more than once
