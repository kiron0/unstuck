---
title: One flavour in every bag
level: hard
topic: bitmask-dp
added: 2027-01-02T11:16:00+06:00
summary: Each child wants a bag with sweets of a single flavour. How many children can get their bag?
time: 1
memory: 256
samples: 2
notes:
  - The first jar fills the bags with 4 and 2 sweets, and the second jar fills the bag with 5.
  - No jar has 4 sweets or more, and sweets from two jars cannot be mixed.
hints:
  - Try to fill the largest bag first from the fullest jar. Find an example with two jars where this is not the best way.
  - There are only few children. Which groups of children can be served by one jar alone? This depends only on one number for each group.
  - Go through the jars one after the other. What do you have to know about all earlier jars? Only which groups of children can have their bags already.
quiz:
  options: [backtracking, greedy, matching]
  tell: >-
    There are at most 10 children, so there are only 1,024 groups. Each jar can add a whole group at once.
thinking:
  limits: >-
    The jars can hold many sweets, and there are up to 50 jars. But 10 children have only 1,024 groups. So groups of children can be listed, and amounts of sweets cannot.
  slow: >-
    For each child, try each jar that still has enough sweets, or send the child away.
  pattern: >-
    What is left in an earlier jar is never needed again, if each jar serves its whole group at once. So only the set of served children is important.
  build: >-
    First compute for each group of children how many sweets they want together. Keep a list of all groups that can be served, and begin with the empty group. For each jar, take each group that was possible before this jar. Join it with each group of other children who together want at most as many sweets as the jar has. The new group is possible too. At the end, look for the possible group with the most children.
  corners: >-
    Use only the groups that were possible before the current jar. Otherwise the same jar is used twice. A jar can stay closed. Several children can get the same flavour. It can be that no child gets a bag.
complexity:
  time: O(j × 3ᵐ)
  space: O(2ᵐ)
  why: For each jar, each child is in the old group, in the new group or in neither of them.
method:
  name: Sets that grow with each box
  spot:
    - Very few items to place
    - Each box can take a group of them
    - Sizes are too large for a table
  steps:
    - Compute the sum of each group.
    - Keep the groups that are possible.
    - Let each box add one fitting group.
    - Read the best group at the end.
  why: >-
    Look at any way to serve some children. For each jar, there is one group of children who get their sweets from it, and these groups have no child in common. So the served children are the first group, joined with the second one and so on. The list after j jars holds exactly those groups that can be served by the first j jars. This is true for no jars. And for one more jar, the children are split into those who are served by earlier jars and those who are served by the new one. The first part was possible before, and the second part fits into the new jar. The method tries all such pairs. So nothing is missed, and nothing wrong is added.
ways:
  - name: Try a jar for each child
    time: O(jᵐ)
    note: Good for tiny cases, and with good tricks also for larger ones.
  - name: Groups and jars
    time: O(j × 3ᵐ)
    note: At most about 3,000,000 steps.
  - name: Only the fullest jars
    time: O(m × 3ᵐ)
    note: With m children, more than m jars are never needed. So sort the jars and keep only the m fullest ones.
tips:
  - Look for the small number in the limits. Here these are the children and not the sweets.
  - All parts of a set can be listed with part = (part - 1) & set. Over all sets, these are 3ᵐ steps.
  - Before you let a box change the table, keep a copy of the old one.
twists:
  - change: Each child pays a price for the bag, and you want to earn as much as possible.
    then: Look for the possible group with the largest sum of prices.
  - change: A jar can serve at most two children.
    then: Then only groups with one or two children can be added by each jar.
  - change: You want to open as few jars as possible for all children.
    then: Keep for each group the smallest number of opened jars.
practice:
  name: Distribute Repeating Integers
  url: https://leetcode.com/problems/distribute-repeating-integers/
bug:
  hints:
    - In the samples, all children get a bag, or none of them does.
    - Try one jar with 2 sweets and two children who want 2 sweets each. How many bags can you fill?
  broken: 'const before = possible'
  fixed: 'const before = possible.slice()'
  why: Without a copy, the groups that this jar has just served count as old groups. So the same jar can serve more children again.
---
There are `j` jars with sweets. Each jar has its own flavour, and you know how many sweets are in it.

There are also `m` children. Child `i` wants a bag with a certain number of sweets, and all sweets in the bag must have the same flavour. The child does not care which flavour it is. Different children can get the same flavour.

A child gets a full bag or nothing. How many children can get their bag at most?

## Input

The first line has `j` and `m`. The second line has `j` numbers, the sweets in the jars. The third line has `m` numbers, the sweets that the children want.

## Output

Print the largest number of children.

## Limits

- `1 ≤ j ≤ 50`
- `1 ≤ m ≤ 10`
- all numbers of sweets are from `1` to `1,000,000`
