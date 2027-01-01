---
title: The richest orderly wing
level: hard
topic: trees
added: 2027-01-01T05:23:00+06:00
summary: Find the branch of a binary tree that is in search order and has the largest sum. All branches at once.
time: 3
memory: 256
samples: 2
notes:
  - The wing of room 2 has the numbers 2, 4 and 5 in the right order, with the sum 11. In the wing of room 1, the 6 lies to the right of the 7.
  - The whole museum is in order, and 3 + 1 + 8 = 12.
hints:
  - Take one room. Which facts about the wing to the left and the wing to the right do you need, to know if the whole wing is in order?
  - Both must be in order. The largest number on the left must be smaller than the number of the room, and the smallest number on the right must be larger. So each wing should report four things. Which ones?
  - Each wing reports if it is in order, its smallest number, its largest number and its sum. Go through the rooms from the deepest ones up to the entrance, and compute these four things from the reports of the two parts.
quiz:
  options: [segment-trees, stacks, dynamic-programming]
  tell: >-
    Each branch of a tree gets a question, and the answer follows from a few facts about the two branches below it.
thinking:
  limits: >-
    There are up to 200,000 rooms, and they can lie in one long line. If you checked each wing on its own, this would be up to 20,000,000,000 steps. And a recursion 200,000 levels deep can break the program.
  slow: >-
    For each room, list the numbers of its wing from left to right, and check if they always rise.
  pattern: >-
    The wings are nested, so the same rooms are looked at again and again. A short report of each wing is enough for the room above it. Then every room is needed only once.
  build: >-
    Make a list of the rooms in which each room stands before the rooms behind it. Walk through this list backwards. For each room, start with its own number as smallest, largest and sum. If there is a left part, it has to be in order, and its largest number must be smaller. Take over its smallest number, and add its sum. The right part works in the same way, mirrored. If the wing is in order, compare its sum with the best one.
  corners: >-
    A room with no doors is always in order. The numbers can be negative, and then the best sum can be negative too, because you must choose a wing. Two equal numbers are never in order. It is not enough to compare a room with its two neighbours, because a number deep inside can be wrong.
complexity:
  time: O(n)
  space: O(n)
  why: Each room is visited twice, once for the list and once for its report.
method:
  name: Short reports from below
  spot:
    - A question for every branch of a tree
    - The rule looks at whole branches, not only at neighbours
    - The branches are nested
  steps:
    - Find out what a branch must tell the place above it.
    - Compute the report from the two reports below.
    - Work from the ends up to the root.
    - Collect the best answer on the way.
  why: >-
    A wing is in order if three things are true. Both parts are in order, every number on the left is smaller than the number of the room, and every number on the right is larger. Every number on the left is smaller exactly if the largest one is, and it is the same with the smallest one on the right. So the reports contain everything that is needed. In an orderly wing, the smallest number is that of the left part, or the room itself if there is no left part. If one part is not in order, no wing around it can be in order. Then its smallest and largest number are never used, so it does not matter what they say. Since the list is walked backwards, both parts have their reports ready when their room comes.
ways:
  - name: List each wing
    time: O(n²)
    note: Good for testing, and it is fast if the tree is not deep.
  - name: One list for all
    time: O(n)
    note: Write down the whole tree from left to right. Each wing is a part of this list. Count the places where the list does not rise, and use running totals for the count and for the sum.
  - name: Reports from below
    time: O(n)
    note: One walk, and no list of numbers.
tips:
  - Ask what a branch has to tell the place above. If the report is short, one walk is enough.
  - Do not start with 0 as the best sum if all sums can be negative.
  - To avoid a deep recursion, write the places into a list first, and walk through it backwards.
twists:
  - change: You want the orderly wing with the most rooms.
    then: Report the number of rooms in place of the sum. The rest stays the same.
  - change: You may leave out rooms at the lower end of a wing.
    then: Now a room can cut off a part that does not fit. The report must say what is possible for each limit, and this is much harder.
  - change: The numbers change from time to time.
    then: Write the tree as a list from left to right, and keep the rises and sums in a segment tree.
practice:
  name: Maximum Sum BST in Binary Tree
  url: https://leetcode.com/problems/maximum-sum-bst-in-binary-tree/
bug:
  hints:
    - In the samples, the best sum is above 0.
    - There is one room with the number -5. What is the largest sum of a wing?
  broken: 'let best = 0'
  fixed: 'let best = -Infinity'
  why: You have to choose a wing, so the answer can be negative. The broken line prints 0, although no wing has this sum.
---
A museum has `n` rooms, and the entrance is in room `1`. From each room, up to two doors lead deeper into the museum, one on the left and one on the right. There is only one way to each room.

Each room has a number for its value, which can be negative if the room needs repairs. A wing is a room together with all rooms that lie behind it.

A wing is in order if this is true for every room in it: all numbers behind its left door are smaller than its own number, and all numbers behind its right door are larger.

One wing in order will be shown to a rich guest. What is the largest possible sum of the numbers in it?

## Input

The first line has `n`. The line after it is about room 1, the next one about room 2, and so on. Each line has the number of the room, the room behind the left door, and the room behind the right door. A `0` means that there is no such door.

## Output

Print the largest sum of a wing that is in order.

## Limits

- `1 ≤ n ≤ 200,000`
- each number is from `-1,000,000,000` to `1,000,000,000`
