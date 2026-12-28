---
title: Stamp run
level: medium
topic: hashing
added: 2026-12-28T21:38:00+06:00
summary: You may buy one more stamp for a messy collection. Find the longest run of numbers you can complete.
time: 2
memory: 256
samples: 2
notes:
  - Buy stamp 6. Then 4, 5, 6, 7 and 8 are complete.
  - The two runs are too far apart. Buy a stamp right next to 1 and 2.
hints:
  - Sorting would help, but you can do without. How do you find out whether a certain stamp is in the pile?
  - Put all numbers into a set. A run begins at a stamp whose lower neighbour is missing. From there, simply count upwards.
  - When the run ends, buy the stamp that is missing and keep counting. This joins the next run if there is one, and otherwise adds one stamp at the end.
quiz:
  options: [two-pointers, union-find, binary-search]
  tell: >-
    The order of the pile means nothing, and you only ask whether a number is there. A set answers that in one step, so you can jump from number to number.
thinking:
  limits: >-
    200,000 stamps with numbers up to a billion. An array with a place for every number is too big. Each stamp may cost a few steps.
  slow: >-
    Start at each stamp and look through the pile for the next number, again and again. For a long run, you also count the same stamps once from every start.
  pattern: >-
    Two ideas make it fast. A set finds a number without searching. And only the first stamp of a run is worth starting from, since all other starts give a shorter piece of the same run.
  build: >-
    Go through the set and skip every stamp whose lower neighbour is there. From a first stamp, count up to the gap, step over it, and count on. The whole length, with the gap filled, is a candidate for the answer.
  corners: >-
    The same stamp can be in the pile several times. The bought stamp always helps, even if it joins nothing. Every run needs its own start, also when it lies directly behind a gap that you have already jumped over.
complexity:
  time: O(n)
  space: O(n)
  why: Every stamp is counted at most twice, once in its own run and once behind a gap.
method:
  name: Start only at the beginning
  spot:
    - The order of the input does not matter
    - You ask whether a value is there
    - Values are too large for a table
  steps:
    - Put all values into a set.
    - Skip each value whose lower neighbour is there. It is not the start of a run.
    - From each start, count up while the next value is there.
    - Keep the best length.
  why: >-
    Each run has exactly one start, so no run is missed. And each value is reached only from the start of its own run, and here once more from the run just before, over the gap. So the inner loops make at most about `2n` steps together, even though they look like a loop in a loop.
ways:
  - name: Search the pile for each next number
    time: O(n²) or more
    note: A few thousand stamps.
  - name: Sort, then go through the neighbours
    time: O(n log n)
    note: Good and simple. Take care with equal numbers.
  - name: A set and the starts
    time: O(n)
    note: No sorting.
tips:
  - Loop over the set, not over the list. Otherwise many equal values start the same run again and again.
  - 'After sorting you can also use two ends: find the longest stretch with at most one number missing. The bought stamp then fills the gap or goes to the end.'
  - The bought stamp always adds at least one. So the answer is never below `2`.
twists:
  - change: You can buy `k` stamps
    then: Sort without doubles, and use two ends. A stretch fits when at most `k` numbers are missing in it, and all `k` stamps count in the end.
  - change: Stamps arrive one by one, and you want the longest run each time
    then: Join neighbours with union-find, and keep the size of each group.
  - change: Print the run itself
    then: Store the start of the best one.
practice:
  name: Longest Consecutive Sequence
  url: https://leetcode.com/problems/longest-consecutive-sequence/
bug:
  hints:
    - The samples have only two runs. Try three runs with one missing stamp between them.
    - You can only fill one gap. Which of the two gaps does the code never try?
  broken: if (stamps.has(first - 1) || stamps.has(first - 2)) continue
  fixed: if (stamps.has(first - 1)) continue
  why: The broken line skips a run when it lies just behind a gap, because it was already counted from the run before. But this run may join an even longer one on its other side.
---
You have a pile of `n` stamps, each with a number. Some stamps are in the pile more than once. A run is a set of stamps whose numbers follow each other without a gap, like 4, 5, 6.

You can buy exactly one more stamp, with any number you like. Find the length of the longest run you can have afterwards.

## Input

The first line has `n`. The second line has the numbers of the stamps, in no particular order.

## Output

Print the length of the longest run.

## Limits

- `1 ≤ n ≤ 200,000`
- Every number is between `1` and `1,000,000,000`
