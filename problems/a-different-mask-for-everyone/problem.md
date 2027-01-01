---
title: A different mask for everyone
level: hard
topic: bitmask-dp
added: 2027-01-02T05:12:00+06:00
summary: Each friend likes some of 40 masks, and nobody wants the same one. In how many ways can they choose?
time: 1
memory: 256
samples: 2
notes:
  - The friends can take the masks 1, 2 and 3 in this order, or 2, 3 and 1. If the first friend takes mask 1, the third one needs mask 3, and if the first one takes mask 2, the third one needs mask 1.
  - Both friends only like mask 5, but only one of them can have it.
hints:
  - Go through the friends one by one. What do you have to remember about the masks that are gone? How many cases are this with 40 masks?
  - There are only 10 friends. What if you go through the masks, and not through the friends?
  - For each set of friends, keep the number of ways in which exactly these friends have a mask already. Now the next mask comes. It is either not used, or one friend from outside the set takes it.
quiz:
  options: [matching, backtracking, number-theory]
  tell: >-
    One side is very small and the other one is larger. A set of the small side can be written as bits, and the larger side is gone through item by item.
thinking:
  limits: >-
    With 40 masks, there are 2⁴⁰ sets of masks, and this is far too much. With 10 friends, there are only 1,024 sets of friends.
  slow: >-
    Let each friend choose a mask that is still free, and count all ways one by one. There can be more than 10¹⁵ of them.
  pattern: >-
    The masks are all different, so each one goes to at most one friend. If you go through the masks, you only have to remember who has one already.
  build: >-
    Keep a table with one number for each set of friends. At first, only the empty set has one way. For each mask, make a copy of the table. This copy stands for the case that nobody takes the mask. Then, for each set and each friend who is not in it and likes the mask, add the number of ways of the set to the number for the set with this friend. Take the remainder each time. In the end, the number for the full set is the answer.
  corners: >-
    A mask may stay unused. The same mask must not be given to two friends, so read from the old table and write into the new one. If two friends like only the same mask, the answer is 0. Do not forget the remainder.
complexity:
  time: O(k × 2ⁿ × n)
  space: O(2ⁿ)
  why: For each of the k = 40 masks, each set of friends is joined with each friend.
method:
  name: Put the smaller side into the bits
  spot:
    - Two kinds of things are matched
    - One side has at most about 20 items
    - Ways are counted
  steps:
    - Find the smaller side.
    - Keep one number for each of its sets.
    - Go through the larger side item by item.
    - Skip the item or give it to one of the small side.
  why: >-
    Look at the first few masks, and at a set of friends. Count the ways to give different ones of these masks to exactly these friends. Now one more mask comes. Each way for the larger number of masks either does not use the new mask, and then it was counted before. Or exactly one friend has it, and without this friend, it is a way for the smaller set with the masks before. These cases never overlap, and no way is missing. So the sum is right after each mask. At the end, the full set counts all ways in which every friend has a mask.
ways:
  - name: Friend by friend
    time: up to 40¹⁰
    note: Every way is walked through. Good for testing with few friends.
  - name: Friend by friend with a memory
    time: too much
    note: The memory needs the set of used masks, and there can be far too many of those sets.
  - name: Mask by mask with sets of friends
    time: O(k × 2ⁿ × n)
    note: Only about 400,000 steps.
tips:
  - If two sides are matched, think about which side should be the set and which one should be the order.
  - A copy of the table stands for "this item is not used".
  - Read from the old table and write into the new one. Then no item is used twice.
twists:
  - change: Each friend has a price for each mask, and the sum should be as low as possible.
    then: Keep the smallest sum for each set, and take the minimum where you add now.
  - change: There are 2 copies of each mask.
    then: Go through each mask twice, but then equal ways are counted more than once. It is better to handle 0, 1 or 2 friends for each mask at once.
  - change: You only want to know if it is possible at all.
    then: This is the question about the largest matching, and it can be solved for thousands of friends.
practice:
  name: Number of Ways to Wear Different Hats to Each Other
  url: https://leetcode.com/problems/number-of-ways-to-wear-different-hats-to-each-other/
bug:
  hints:
    - In sample 1, all masks are used in the end.
    - Try one friend who likes the masks 1 and 2. What does the broken code count?
  broken: 'const next = ways.map(() => 0)'
  fixed: 'const next = [...ways]'
  why: A mask may stay unused. The broken line starts with an empty table, so each mask has to be taken by somebody.
---
`n` friends are going to a carnival. In a shop, there are masks of different kinds with the numbers `1` to `40`, and there is exactly one of each kind.

Each friend has a list with the masks that they like. Each friend takes one mask from their own list, and no two friends can take the same one.

In how many ways can the friends choose their masks?

## Input

The first line has `n`. Then `n` lines follow, one for each friend. Each line begins with the number of masks on the list, and then the numbers of these masks follow.

## Output

The number of ways can be very large. Print its remainder when you divide it by `1,000,000,007`.

## Limits

- `1 ≤ n ≤ 10`
- each list has from `1` to `40` different masks
