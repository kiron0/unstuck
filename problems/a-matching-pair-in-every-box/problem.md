---
title: A matching pair in every box
level: medium
topic: union-find
added: 2027-01-02T05:18:00+06:00
summary: Gloves are mixed up in boxes of two. How few swaps do you need until each box holds a matching pair?
time: 1
memory: 256
samples: 2
notes:
  - Swap the second glove in box 1 with the second glove in box 3. Then box 1 is fine. After one more swap between the boxes 2 and 3, all pairs match.
  - Box 1 is fine already. One swap is enough for the boxes 2 and 3.
hints:
  - Look at one box with two different gloves, for example 1 and 2. Where are their partners? And what about the gloves that lie with these partners?
  - If you follow the partners from box to box, you come back to the start at some time. How many boxes are in such a ring? And how many swaps does a ring of 3 boxes need?
  - One swap can make one box right, and the last swap of a ring makes two boxes right. So a ring of r boxes needs r - 1 swaps. Which simple tool counts this without walking along the rings?
quiz:
  options: [greedy, hashing, two-pointers]
  tell: >-
    Each box ties two kinds together, and only the groups that arise matter. Every tie that really joins two groups costs one swap.
thinking:
  limits: >-
    There are up to 100,000 boxes. Searching for the partner in all boxes takes up to 10,000,000,000 steps, so the work for each box must be tiny.
  slow: >-
    Go through the boxes. If one does not match, search for the partner of the first glove in all boxes after it, and swap.
  pattern: >-
    Boxes that hold gloves of each other form a ring. Only the size of the rings matters, and not the order of the swaps.
  build: >-
    Take the kinds of gloves as points. Each box joins its two kinds. Use groups with a leader. For each box, find the leaders of both kinds. If they are different, join the two groups and count one swap. If they are the same, the box closes a ring or holds a pair already, and it costs nothing. The count at the end is the answer.
  corners: >-
    A box with a matching pair is a ring of its own, and it needs no swap. Two boxes with the same two kinds need only one swap. Always compare the leaders and not the kinds themselves.
complexity:
  time: O(n)
  space: O(n)
  why: Each box needs two searches for a leader and at most one join, and both take almost no time.
method:
  name: Count the joins
  spot:
    - Each place ties two kinds together
    - Swaps should bring partners together
    - Only the fewest swaps are asked
  steps:
    - Take the kinds as points.
    - Each place joins its two kinds.
    - Count the joins that connect two groups.
    - This count is the answer.
  why: >-
    Each kind is in the boxes exactly twice, so each point has two links, and the groups are rings. A ring of r kinds has r boxes. In the end, there must be n rings with one box each. One swap touches only two boxes, so it can split a ring into two, but never into more. So the number of rings grows by at most 1 with each swap, and at least n minus the number of rings are needed. And this is enough. In each ring with more than one box, one swap brings two partners together and splits off a finished box. The number of groups begins at n, and each counted join makes it smaller by 1. So the count is exactly n minus the number of rings.
ways:
  - name: Repair box by box with a search
    time: O(n²)
    note: Correct, because each swap finishes at least one box. Good for testing.
  - name: Repair box by box with a list of places
    time: O(n)
    note: Keep for each glove where it is, and update this after each swap.
  - name: Count the joins
    time: O(n)
    note: No glove is moved at all, only counted.
tips:
  - For the fewest swaps, look for rings. A ring of r items often needs r - 1 swaps.
  - If only a number is asked, you may not have to play the swaps at all.
  - With groups, always compare the leaders.
twists:
  - change: Only boxes next to each other can swap.
    then: This is much harder to count. Look at how many gloves must pass each border.
  - change: Each box holds three gloves of the same kind in the end.
    then: The groups are not rings any more, and there is no simple formula.
  - change: The gloves must also lie in the order left and right.
    then: Then each glove is different. Turning a box costs extra, and it has to be counted on its own.
practice:
  name: Couples Holding Hands
  url: https://leetcode.com/problems/couples-holding-hands/
bug:
  hints:
    - In the samples, the gloves lie so that a wrong comparison does not matter.
    - Try two boxes that both hold the gloves 1 and 2, in this order. One swap is enough. What does the broken code count?
  broken: 'const a = gloves[2 * box]'
  fixed: 'const a = find(gloves[2 * box])'
  why: The groups must be compared by their leaders. The broken line takes the kind itself, so it does not see that both gloves are in the same group already.
---
In a drawer, there are `n` boxes with two gloves each. There are `n` kinds of gloves, and there are exactly two gloves of each kind. But somebody has mixed them up, so many boxes hold two gloves that do not match.

In one swap, you take one glove from a box and one glove from another box, and put each one in the place of the other.

How many swaps do you need at least until every box holds two gloves of the same kind?

## Input

The first line has `n`. The second line has `2 × n` numbers. The first two are the kinds of the gloves in box `1`, the next two are the kinds in box `2`, and so on.

## Output

Print the smallest number of swaps.

## Limits

- `1 ≤ n ≤ 100,000`
- each kind from `1` to `n` is there exactly twice
