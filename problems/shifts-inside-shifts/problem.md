---
title: Shifts inside shifts
level: medium
topic: fenwick-trees
added: 2026-12-29T08:18:00+06:00
summary: Guards at a harbour work in shifts. For each shift, count the others that lie completely inside it.
time: 3
memory: 256
samples: 2
notes:
  - The shift from 1 to 9 holds the shifts from 2 to 5 and from 6 to 9. These two hold no other shift. The last one, from 4 to 12, holds only the shift from 6 to 9.
  - Both shifts start at the same time, and the longer one holds the shorter one.
hints:
  - A shift lies inside another one if two things are true, one about its start and one about its end. Can you make one of them true by a good order?
  - Go through the shifts from the latest start to the earliest. All shifts that you have seen before start later or at the same time. Which question is left?
  - Count how many of the seen shifts end at your end or earlier. Keep a Fenwick tree over all possible ends, and add one for each shift that you have seen.
quiz:
  options: [stacks, greedy, union-find]
  tell: >-
    You count pairs with two conditions. Sorting takes care of the first one, and the second one is a count of smaller values that changes all the time.
thinking:
  limits: >-
    200,000 shifts make 40 billion pairs. Sorting and about 18 steps for each shift are fine. The times go up to a billion, but there are at most 200,000 different ends.
  slow: >-
    Compare each shift with all others, and check both conditions. Most of the time, the first condition alone already says no.
  pattern: >-
    With two conditions, sort by one of them. Then the order itself guarantees it, and only the other one has to be counted. "How many of the values so far are at most x" is exactly what a Fenwick tree answers, while new values come in.
  build: >-
    Sort the shifts by their start, from late to early. Replace each end by its place in the sorted list of all ends. Go through the shifts. For each one, ask the tree how many ends up to its own have been added, store this for the shift, and then add its own end.
  corners: >-
    Shifts with the same start need care. The shorter one lies inside the longer one, so it must be added first. So sort by the end from early to late when the starts are equal. The ends can be equal as well, and they count, so ask for "at most" and not for "less". Write the answers in the order of the input.
complexity:
  time: O(n log n)
  space: O(n)
  why: Sorting takes n log n steps. Each shift then needs one question and one change in the tree, with about 18 steps each.
method:
  name: Sort by one condition, count the other
  spot:
    - You count pairs of items with two conditions
    - Both conditions compare numbers
    - All items are known in advance
  steps:
    - Sort so that the first condition is always true for earlier items.
    - Decide the order of equal items by the second condition.
    - Keep the second values in a Fenwick tree.
    - Ask before you add the item itself.
  why: >-
    When a shift is handled, the tree holds the ends of all shifts that come before it in the order. These start later, or at the same time and end earlier. So all of them pass the first condition. A shift that comes later in the order starts earlier, or at the same time and ends later, so it cannot lie inside. So the count over the ends finds all inner shifts and nothing else.
ways:
  - name: Compare all pairs
    time: O(n²)
    note: Up to about 20,000 shifts.
  - name: Sort, and insert the ends into a sorted list
    time: O(n²)
    note: Finding the place is fast, but moving the rest of the list is not. Often good enough in Python.
  - name: Sort, and use a Fenwick tree
    time: O(n log n)
    note: Works for all inputs, and the code is short.
  - name: Merge sort with counting
    time: O(n log n)
    note: Count while two sorted halves are joined. No tree is needed.
tips:
  - Before you write the comparison, decide what happens with equal starts, and test exactly this.
  - Replace large values by their place in the sorted order. Only the order matters here.
  - If an answer belongs to an item, sort a list of indexes, or keep the index with the item.
twists:
  - change: For each shift, count the others that hold it completely
    then: Go through the same order backwards, and count ends that are at least as late.
  - change: Is there any shift inside another one?
    then: No tree is needed. In the sorted order, keep the smallest end so far and compare with it.
  - change: Count the shifts that only overlap
    then: Count those that start before your end and end after your start with two sorted lists, and subtract the inner and outer ones.
practice:
  name: Nested Ranges Count
  url: https://cses.fi/problemset/task/2169
bug:
  hints:
    - In the samples, of two shifts with the same start, the shorter one comes first in the input.
    - Two shifts start at the same time. Which one must be in the tree when the other one asks?
  broken: 'order.sort((one, other) => starts[other] - starts[one])'
  fixed: 'order.sort((one, other) => starts[other] - starts[one] || ends[one] - ends[other])'
  why: With equal starts, the broken line keeps the order of the input. If the longer shift comes first, it asks before the shorter one is in the tree, and misses it.
---
At a harbour, `n` guards work in shifts. Each shift has a start and an end. No two shifts are equal, but they may have the same start or the same end.

A shift lies inside another one if it does not start earlier and does not end later.

For each shift, count how many of the other shifts lie inside it.

## Input

The first line has `n`. Each of the next `n` lines has the start and the end of one shift.

## Output

Print one line with `n` numbers, the count for each shift in the order of the input.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ start < end ≤ 1,000,000,000`
- No two shifts have both the same start and the same end
