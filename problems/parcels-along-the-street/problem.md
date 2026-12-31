---
title: Parcels along the street
level: hard
topic: segment-trees
added: 2026-12-31T07:20:00+06:00
summary: Some houses give a parcel, others want one, and houses change their minds. How many can a courier deliver on a walk?
time: 2
memory: 512
samples: 2
notes:
  - On the first walk, the houses 1 and 3 give a parcel, and the houses 2 and 4 get one. Then house 3 wants a parcel too, so only one can be delivered.
  - The only house with a parcel comes last.
hints:
  - Look at one walk. If a house wants a parcel and the bag is not empty, is there ever a reason not to deliver?
  - No. So a walk can be described by three numbers, the delivered parcels, the parcels left in the bag, and the wishes that could not be fulfilled. What happens if another walk follows directly?
  - The parcels left from the first part can fulfil open wishes of the second part. So two neighbouring parts can be joined with one comparison. Keep these numbers for the blocks of a tree.
quiz:
  options: [stacks, prefix-sums, fenwick-trees]
  tell: >-
    Questions about stretches come mixed with changes, and the answers for two neighbouring parts can be joined into one.
thinking:
  limits: >-
    There are up to 100,000 houses and 100,000 lines. Walking the street for each question takes up to 10,000,000,000 steps. With a tree, each line needs about 34 blocks.
  slow: >-
    For each question, walk along the houses and keep the number of parcels in the bag. This works for a few thousand lines.
  pattern: >-
    For everything outside, only two things about a part are important. What is left in the bag at its end, and how many wishes are still open. Where exactly this happened does not matter.
  build: >-
    Give each house a leaf with either one parcel in the bag or one open wish. To join a left and a right part, the number of new deliveries is the smaller one of the left bag and the right open wishes. Add it to the deliveries, and subtract it from both. For a change, renew the leaf and all blocks above. For a question, collect the blocks from both ends. Join those from the left side at the right end of the left result, and those from the right side in front of the right result.
  corners: >-
    The order of the parts matters. Parcels go only from left to right, so joining in the wrong order gives wrong answers. The bag is empty at the beginning of each walk. A part without houses has three zeros.
complexity:
  time: O((n + q) log n)
  space: O(n)
  why: The tree has 2 × n blocks, and each line visits at most about two blocks on each level.
method:
  name: Blocks that can be joined
  spot:
    - Answers for stretches, with changes in between
    - Two neighbouring answers give the answer for both
    - The order of the parts matters
  steps:
    - Find a short description of a part.
    - Write the rule that joins two parts.
    - Keep the descriptions in a tree.
    - Join from left to right for a question.
  why: >-
    In one part, delivering as soon as possible is best, because a parcel can be used for any later wish. So after the left part, the largest possible number of parcels is in the bag. In the right part alone, the wishes that stay open are exactly those that no parcel from the right part can reach. Each parcel from the left fulfils one of them. It cannot do more, because all other wishes on the right already have a parcel. So the rule gives the best result for both parts together. As it also works for parts that were joined before, every block in the tree is right.
ways:
  - name: Walk for each question
    time: O(n × q)
    note: One number for the bag. Good for testing.
  - name: Running totals and their lowest point
    time: O((n + q) log n)
    note: The open wishes are given by the lowest total of the stretch. Without changes, a table of doubled ranges is enough.
  - name: Tree with three numbers in each block
    time: O((n + q) log n)
    note: Works with changes, and the rule comes directly from the story.
tips:
  - Ask what someone outside must know about a part. This gives the numbers for a block, and often two or three are enough.
  - In a tree without recursion, keep one result for each side, and join both at the end. Otherwise, the order gets mixed up.
  - Parcels and wishes behave like opening and closing brackets. The number of deliveries is the number of pairs in the longest correct row of brackets.
twists:
  - change: The courier starts with some parcels in the bag.
    then: Join a part with only these parcels in front of the stretch.
  - change: The bag has room for only c parcels.
    then: The best choice is still simple, but a block now needs more than three numbers. For small c, store the result for each number of parcels at the start.
  - change: A line changes all houses of a stretch into the opposite.
    then: Store both versions in each block, the normal one and the changed one. A note then swaps them.
practice:
  name: Sereja and Brackets
  url: https://codeforces.com/problemset/problem/380/C
bug:
  hints:
    - In the samples, the walk is always the whole street, and its blocks are only collected from one side.
    - Take 8 houses and walk from 1 to 7. Which blocks are used, and in which order are they joined?
  broken: 'if (b & 1) right = join(right, tree[--b])'
  fixed: 'if (b & 1) right = join(tree[--b], right)'
  why: The blocks from the right side are found from the outside to the inside. So a new block stands to the left of everything that was collected there before. The broken line puts it on the wrong side.
---
A long street has `n` houses in a row. Each house either has a parcel to give away, or it wants to get one. It does not matter which parcel it gets.

A courier starts at house `a` with an empty bag and walks to house `b`, always forwards. At a house with a parcel, the courier can take it. At a house that wants one, the courier can hand over a parcel from the bag. How many parcels can be handed over at most?

From time to time, a house changes its mind. If it had a parcel to give away, it now wants one, and the other way round. The walks are only plans, so nothing at the houses changes because of them.

## Input

The first line has `n` and `q`. The second line has one word with `n` letters. The letter `P` is a house with a parcel, and `W` is a house that wants one. Each of the next `q` lines is one of these:

- `1 i` means that house `i` changes its mind
- `2 a b` asks about a walk from house `a` to house `b`

There is at least one question.

## Output

For each question, print the largest number of parcels that can be handed over, each on its own line.

## Limits

- `1 ≤ n, q ≤ 100,000`
- `1 ≤ i ≤ n`
- `1 ≤ a ≤ b ≤ n`
