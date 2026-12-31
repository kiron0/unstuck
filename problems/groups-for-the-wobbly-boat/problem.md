---
title: Groups for the wobbly boat
level: medium
topic: two-pointers
added: 2026-12-31T07:20:00+06:00
summary: The lightest and the heaviest person of a group sit at the ends of a boat. How many groups keep it from sinking?
time: 1
memory: 256
samples: 2
notes:
  - The 3 has to be in the group, and the 7 is too heavy for it. The groups are 3 with 5, 3 with 6, and all three. A person alone sits at both ends, and only the 3 is light enough for this.
  - Even the lightest person alone counts twice, and 5 + 5 is more than 8.
hints:
  - Does the order of the people matter? Would it help to sort them?
  - Suppose that a certain person is the lightest one of the group. How heavy can the heaviest one be? How many groups are there then?
  - Everyone between this person and the heaviest allowed one is free to come or not, so there are 2 to the power of their number. When the lightest one gets heavier, the heaviest allowed one gets lighter. So two fingers are enough.
quiz:
  options: [prefix-sums, dynamic-programming, binary-search]
  tell: >-
    Only the smallest and the largest value of a group matter. After sorting, both limits move towards each other.
thinking:
  limits: >-
    There are up to 200,000 people, so there are far too many groups to list. After sorting, one walk from both ends is enough. The answer is huge, so only a remainder is wanted.
  slow: >-
    Go through all groups, and look for the lightest and the heaviest person in each. This works for about 15 people.
  pattern: >-
    Everyone who is neither the lightest nor the heaviest does not matter. So groups can be counted in whole families, all with the same lightest person.
  build: >-
    Sort the weights, and prepare all powers of 2 with the remainder. Put one finger on the lightest and one on the heaviest person. If both together are too heavy, move the right finger one step to the left. If not, the left person can be the lightest one of a group with anyone up to the right finger. The people between them, with the right one included, are free, so add 2 to the power of right minus left. Then move the left finger one step to the right.
  corners: >-
    A person alone is a group too, and the weight counts at both ends. So go on while both fingers are at the same person. People with equal weights are different people. Always take the one on the left as the lightest, so that no group is counted twice.
complexity:
  time: O(n log n)
  space: O(n)
  why: Sorting takes the most time. After that, each step moves one finger, so there are at most n steps.
method:
  name: Fix the smallest, count free choices
  spot:
    - Only the smallest and the largest value count
    - The number of groups is wanted
    - The items can be sorted
  steps:
    - Sort the items.
    - Fix the smallest item of the group.
    - Find the largest allowed partner with a second finger.
    - Count 2 for each free item between them.
  why: >-
    After sorting, each group has exactly one leftmost person. If this person is at the left finger, all others must stand further right, and none of them may be too heavy. If the pair with the right finger fits, then all people between them fit as well, because they are lighter. So each of them can be in the group or not, and every choice is good. People to the right of the right finger were removed, because they were too heavy even with someone lighter than the current person. So they are too heavy now too, and nothing is missed.
ways:
  - name: All groups
    time: O(2ⁿ × n)
    note: Follows the story. Good for testing.
  - name: Search the heaviest partner by halving
    time: O(n log n)
    note: For each person as the lightest one, find the last fitting partner in the sorted list.
  - name: Two fingers
    time: O(n log n)
    note: After sorting, only one walk.
tips:
  - When you count groups, choose one special member, like the lightest. Then each group belongs to exactly one family.
  - Compute all powers of 2 once at the beginning. Computing each one again takes much longer.
  - Taking the remainder does not change the counting. Do it after each step.
twists:
  - change: The difference between the heaviest and the lightest must be at most d.
    then: Both fingers now move in the same direction, because a heavier start allows a heavier end.
  - change: Each group must have exactly k people.
    then: Replace the power of 2 by the number of ways to choose k - 1 people from the free ones.
  - change: The lightest plus the heaviest must be at least t.
    then: Fix the heaviest one, and count the free people to the left in the same way. Or take all groups minus those below t.
practice:
  name: Number of Subsequences That Satisfy the Given Sum Condition
  url: https://leetcode.com/problems/number-of-subsequences-that-satisfy-the-given-sum-condition/
bug:
  hints:
    - In the samples, the walk ends with a person who is too heavy to sit alone.
    - One person with the weight 2 wants to use a boat for 10. How many groups are there?
  broken: 'while (left < right) {'
  fixed: 'while (left <= right) {'
  why: The broken line stops when both fingers are at the same person. But this person alone can be a group, and it is missing if the weight fits.
---
A small boat wobbles a lot. When a group gets in, the lightest person sits at the front and the heaviest one at the back. All others sit in the middle, where their weight does no harm.

The boat stays dry if the weight at the front and the weight at the back are together at most `t`. If a person goes alone, the weight counts for both ends.

There are `n` people at the lake. How many different groups with at least one person can use the boat? Two groups are different if someone is in one of them but not in the other.

## Input

The first line has `n` and `t`. The second line has the `n` weights.

## Output

Print the number of groups. It can be huge, so print the remainder after dividing by `1,000,000,007`.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ t ≤ 1,000,000,000`
- each weight is from `1` to `1,000,000,000`
