---
title: Calm hours at the harbour
level: hard
topic: fenwick-trees
added: 2026-12-30T07:20:00+06:00
summary: The water rises and falls from hour to hour. In how many stretches of time is the whole change within two limits?
time: 2
memory: 256
samples: 2
notes:
  - The four stretches are hour 1 with a change of 3, the hours 2 and 3 with 3, the hours 2 to 4 with 4, and hour 3 with 5.
  - The water rises by at most 3 in all, so no stretch reaches 5.
hints:
  - The change over a stretch is the level at its end minus the level at its start. How many levels are there, with the one before the first hour?
  - So you count pairs of levels, and the later one must be larger than the earlier one by an amount from lo to hi. Fix the later level. Which earlier levels fit?
  - They are between the later level minus hi and the later level minus lo. So go through the levels in time, and ask how many earlier ones are in this range. A Fenwick tree over the sorted levels answers this.
quiz:
  options: [backtracking, linked-lists, graphs]
  tell: >-
    For each moment, you count how many earlier values are in a range, and then add the new value. Counting and adding take turns.
thinking:
  limits: >-
    There are up to 100,000 hours, so there are five billion stretches. The levels can be negative and very large.
  slow: >-
    For each start, go through all ends, and add up the changes as you go.
  pattern: >-
    With running totals, a stretch is only a pair of levels. And counting earlier values in a range is what a Fenwick tree does well, once the values have small numbers.
  build: >-
    Compute all levels, starting with 0 before the first hour. Sort them, so that each value has a place. Then go through the levels in the order of time. For each one, count the earlier levels from level - hi to level - lo with two sums from the tree. Then add the level itself to the tree.
  corners: >-
    Ask first and add afterwards, or an empty stretch is counted when 0 is within the limits. Both limits are allowed values, so search for the first place that is larger than level - lo. The level before the first hour is needed too. The answer can be about five billion.
complexity:
  time: O(n log n)
  space: O(n)
  why: Sorting takes this long. For each level, there are two searches by halving, two sums and one change in the tree.
method:
  name: Count earlier totals in a range
  spot:
    - Count stretches whose sum is in a range
    - Values can be negative, so two fingers do not work
    - Order in time and order in size both matter
  steps:
    - Turn stretches into pairs of running totals.
    - Give all totals a place by sorting them.
    - Go through them in time, and count the ones that fit.
    - Add the current total after counting.
  why: >-
    A stretch from hour i to hour j changes the level by level j minus level i - 1. Each stretch belongs to exactly one pair of an earlier and a later level. The condition says that the earlier level is from level j minus hi to level j minus lo. When we come to level j, the tree holds exactly the earlier levels, because we add each one after its own question. So each good pair is counted once, at its later level, and no other pair is.
ways:
  - name: Try all stretches
    time: O(n²)
    note: Good for a few thousand hours.
  - name: Fenwick tree over sorted levels
    time: O(n log n)
    note: Short and clear. It also works if the questions change over time.
  - name: Count while sorting
    time: O(n log n)
    note: Split the levels into two halves. If both halves are sorted, two pointers count all pairs across the middle. No tree is needed.
tips:
  - Without negative changes, the levels only rise, and two fingers are enough. Check this first.
  - If values are huge but few, sort them and work with their places.
  - In a sorted list, count values from x to y as the first place above y minus the first place of x. This is right even if x or y are not in the list.
twists:
  - change: The whole change must be exactly s.
    then: A map with the number of earlier levels is enough. No order is needed.
  - change: Count only stretches of at least five hours.
    then: Add each level to the tree five steps later.
  - change: How long is the longest calm stretch?
    then: Store in a tree the earliest time for each level, and ask for the smallest time in a range.
practice:
  name: Count of Range Sum
  url: https://leetcode.com/problems/count-of-range-sum/
bug:
  hints:
    - In the samples, no stretch has a change of exactly the lower limit.
    - The water rises by 2 in one hour, and lo is 2. Is this hour counted?
  broken: 'const to = place(level - lo)'
  fixed: 'const to = place(level - lo + 1)'
  why: The broken line stops just before the levels that are exactly lo lower. So stretches with a change of exactly lo are missed.
---
At a harbour, somebody writes down each hour how much the water has changed, in millimetres. A positive number means that it has risen, and a negative one that it has fallen. The list has `n` numbers.

A stretch is one or more hours in a row. Its change is the sum of its numbers, so it only compares the level before and after. The boats like a stretch if its change is at least `lo` and at most `hi`.

How many stretches do the boats like?

## Input

The first line has `n`, `lo` and `hi`. The second line has the changes for the `n` hours.

## Output

Print the number of stretches that the boats like.

## Limits

- `1 ≤ n ≤ 100,000`
- each change is from `-1,000,000` to `1,000,000`
- `-100,000,000,000 ≤ lo ≤ hi ≤ 100,000,000,000`
