---
title: Blue wagons in a chain
level: easy
topic: linked-lists
added: 2027-01-02T20:12:00+06:00
summary: Some wagons of a long train are blue. How many groups of blue wagons stand side by side?
time: 1
memory: 256
samples: 2
notes:
  - The train is 2, 5, 1, 4, 3, and the blue wagons are 2, 5 and 4. Wagons 2 and 5 form one group, and wagon 4 is alone.
  - The train is 3, 1, 2. Wagon 1 is the only blue one, so there is one group.
hints:
  - You could walk through the train and watch when a group begins. Which information do you need about each wagon?
  - Each group has exactly one first wagon and one last wagon. How can you see at one blue wagon that it is the last one of its group?
  - For this, you only need the wagon behind it. So do you have to walk through the train at all?
quiz:
  options: [union-find, hashing, two-pointers]
  tell: >-
    Each item knows only the next one, and the question is about neighbours in this chain.
thinking:
  limits: >-
    There are up to 200,000 wagons. Searching the list of blue wagons for each wagon could take 40,000,000,000 steps, so you need a quick way to see if a wagon is blue.
  slow: >-
    Walk through the train, and for each wagon, search the whole list of blue numbers.
  pattern: >-
    Count something that every group has exactly once. The last wagon of a group is such a thing.
  build: >-
    Mark all blue wagons in a list of yes and no. Then look at each blue wagon and the one behind it. If there is no wagon behind it, or if that wagon is not blue, a group ends here. So add 1. The order in which you look at the blue wagons does not matter.
  corners: >-
    The last wagon of the train has nobody behind it. If it is blue, its group ends there and must be counted. Blue wagons with numbers that follow each other do not have to be neighbours in the train.
complexity:
  time: O(n)
  space: O(n)
  why: One mark for each blue wagon, and one look behind each of them.
method:
  name: Count the ends, not the groups
  spot:
    - Runs of marked items in a chain
    - Only the number of runs is asked
    - Each item knows its neighbour
  steps:
    - Mark the chosen items.
    - Look at the neighbour behind each one.
    - Count those where a run stops.
  why: >-
    A group is a run of blue wagons that is as long as possible. So behind its last wagon, there is either a wagon that is not blue, or nothing. Every other wagon of the group has a blue wagon behind it. So each group has exactly one wagon that passes the test, and a wagon that is not blue is never tested. This means that the number of wagons that pass is the number of groups. Nothing in this argument uses the order of the train, and this is why a loop over the blue numbers is enough.
ways:
  - name: Walk through the train
    time: O(n)
    note: Count each time when a blue wagon follows a wagon that is not blue.
  - name: Count the ends
    time: O(n)
    note: Needs no walk, only a look at one neighbour.
  - name: Join neighbours into groups
    time: O(n)
    note: Works with union-find too, but this is much more than you need.
tips:
  - To count groups, count something that each group has exactly once, like its end.
  - For quick questions like "is it in the list", mark the items first.
  - Think about the end of a chain, where no neighbour exists.
twists:
  - change: You want to know the length of the longest group.
    then: Now walk through the train, and count up as long as the wagons are blue.
  - change: The train is a ring.
    then: The same test works. Only if all wagons are blue, no group ends anywhere, and the answer is 1.
  - change: One wagon after the other becomes blue, and you want the number of groups each time.
    then: Look at both neighbours. A new wagon adds 1 and takes away 1 for each blue neighbour.
practice:
  name: Linked List Components
  url: https://leetcode.com/problems/linked-list-components/
bug:
  hints:
    - In the samples, the last wagon of the train is not blue.
    - Take a train with two wagons, and only the last one is blue. How many groups are there?
  broken: 'if (behind !== 0 && !isBlue[behind]) groups++'
  fixed: 'if (!isBlue[behind]) groups++'
  why: A group can also end at the end of the train. The broken line counts a group only if another wagon comes behind it.
---
A train has `n` wagons. Each wagon knows only which wagon is behind it. Exactly `k` of the wagons are blue.

Blue wagons that stand directly one behind the other belong to the same group. A blue wagon without a blue neighbour is a group of its own.

How many groups of blue wagons are there?

## Input

The first line has `n`, `k` and the number of the first wagon. The second line has `n` numbers. They tell for wagon 1 up to wagon `n` which one is behind it, and 0 stands for the end of the train. The third line has the numbers of the `k` blue wagons, in any order.

## Output

Print the number of groups.

## Limits

- `1 ≤ k ≤ n ≤ 200,000`
- the chain holds every wagon exactly once
- the `k` numbers are different
