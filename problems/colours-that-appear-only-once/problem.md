---
title: Colours that appear only once
level: medium
topic: linked-lists
added: 2027-01-01T09:21:00+06:00
summary: Take all rings out of a sorted chain whose colour appears more than once, and close the gaps.
time: 3
memory: 256
samples: 2
notes:
  - The chain is 2, 4, 1, 3, 5 with the colours 1, 4, 4, 4 and 9. Rings 4, 1 and 3 have the same colour and are taken out.
  - Both colours appear only once.
hints:
  - Equal colours hang next to each other. How can you find out where such a group ends?
  - Walk to the last ring of the group. If this is the ring where you started, it is alone and stays. Otherwise, the whole group goes. Which link has to change then?
  - Remember the last ring that stays. It gets a new link to the ring behind the group. Put an imaginary ring in front of the chain, so that this also works if the first group goes.
quiz:
  options: [hashing, two-pointers, stacks]
  tell: >-
    The items hang on each other by links, and some of them have to go. Then the item before a gap needs a new link.
thinking:
  limits: >-
    There are up to 200,000 rings. One walk along the chain is enough, because equal colours are neighbours. Searching the whole chain for each ring could take 40,000,000,000 steps.
  slow: >-
    For each ring, go through the whole chain and count how often its colour appears. Then write down the rings with a count of 1.
  pattern: >-
    The chain is sorted by colour, so all rings of one colour form a block. Whole blocks are kept or thrown away. To take out a block, a single link must change, the one right before it.
  build: >-
    Put an imaginary ring 0 in front. It is the last ring that stays at the beginning. At each ring, walk to the end of its group. If the group has only this ring, it becomes the last one that stays. Otherwise, let the last one that stays point to the ring behind the group. Go on with the ring behind the group.
  corners: >-
    The first group can go, and the last one too. If all groups go, the chain is empty, and you print 0. After a group is taken out, the last ring that stays does not change, because the next group can go as well.
complexity:
  time: O(n)
  space: O(1)
  why: Each ring is visited once, and apart from the links only a few numbers are stored.
method:
  name: Last one that stays, and the end of the group
  spot:
    - Some items are taken out of a chain
    - Equal items are neighbours
    - Even the first item can go
  steps:
    - Put an imaginary item in front.
    - Find the end of the current group.
    - Keep the group, or jump over it with one link.
    - Go on behind the group.
  why: >-
    At the start of each round, everything up to the last ring that stays is finished, and this ring points to the current one. If the group has only one ring, it stays, and it becomes the new last ring. It points to the next group, so the sentence is true again. If the group has more rings, the last one that stays gets a link to the ring behind the group. So the sentence is true again as well, and the whole group is no longer in the chain. Since the chain is sorted, a colour can never come back later. So a group with one ring really is a colour that appears only once. In the end, the imaginary ring points to the first ring that stays, or to nothing.
ways:
  - name: Count for each ring
    time: O(n²)
    note: Good for testing.
  - name: Count all colours first
    time: O(n)
    note: With a map of counts. It also works if the chain is not sorted, but it needs memory.
  - name: Walk group by group
    time: O(n)
    note: No extra memory, because equal colours are neighbours.
tips:
  - If the first item of a chain can go, put an imaginary item in front. Then it is a case like all others.
  - Do not move the last one that stays when a group goes. The next group may go too.
  - Before you follow a link, check that there is a next item.
twists:
  - change: One ring of each colour should stay.
    then: This is easier. Let each ring point to the ring behind its group. The first ring always stays.
  - change: The chain is not sorted.
    then: Count the colours in a map first. Then walk once, and jump over each ring whose colour appears more than once.
  - change: Each colour may stay up to two times.
    then: Keep the first two rings of each group, and let the second one point behind the group.
practice:
  name: Remove Duplicates from Sorted List II
  url: https://leetcode.com/problems/remove-duplicates-from-sorted-list-ii/
bug:
  hints:
    - In the samples, the first ring of the chain always stays.
    - The first two rings have the same colour. Where does the chain begin after they are gone?
  broken: 'let last = first'
  fixed: 'let last = 0'
  why: If the first group has to go, there is no ring before it that stays. The imaginary ring 0 takes this role. The broken line keeps the first ring in every case.
---
At a party, there is a long chain of `n` paper rings. Each ring has a colour, and the colours have numbers. The rings are sorted by colour, so along the chain, the numbers never get smaller. For each ring, you only know which one hangs behind it.

Your friends say that a colour is special only if it appears once. So you take out all rings whose colour appears more than once in the chain. Not even one of them stays. The other rings are joined again in the same order.

Which rings are in the chain after that?

## Input

The first line has `n` and the number of the first ring. The second line has `n` numbers, the colours of the rings `1` to `n`. The third line has `n` numbers. Number `i` is the ring behind ring `i`, or `0` if ring `i` is the last one.

## Output

Print the numbers of the rings that are left, in the order of the chain. If no ring is left, print `0`.

## Limits

- `1 ≤ n ≤ 200,000`
- each colour is from `1` to `1,000,000,000`
- all `n` rings are in the same chain
