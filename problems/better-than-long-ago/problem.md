---
title: Better than long ago
level: medium
topic: stacks
added: 2026-12-31T23:21:00+06:00
summary: Find two days as far apart as possible so that the later day was at least as good as the earlier one.
time: 2
memory: 256
samples: 2
notes:
  - Day 2 had 4 lengths and day 6 had 5, and they are 4 days apart. Day 1 with 9 lengths is better than all days after it.
  - It gets worse each day, so there is no such pair.
hints:
  - Think about the earlier day. Day 3 had 7 lengths and day 5 had 8. Can day 5 ever be the best earlier day?
  - A day is only useful as the earlier one if it was worse than all days before it. How do these useful days look from left to right?
  - Put the useful days on a stack. The number of lengths falls from the bottom to the top. Now walk through the later days from the end. While the top day is not better than the current one, take the distance and remove the top.
quiz:
  options: [two-pointers, binary-search, segment-trees]
  tell: >-
    Among the earlier days, only the ones that set a new low can be useful. They form a falling pile, and from the far end you take them off one after another.
thinking:
  limits: >-
    There are up to 300,000 days. All pairs would be 45,000,000,000. With the pile, each day is pushed at most once and removed at most once.
  slow: >-
    For each earlier day, start at the last day and walk back until you find a day that was at least as good.
  pattern: >-
    An early and low start is always at least as good as a later and higher one. This leaves only the new lows. For the later days, start at the far end, because the first match of a start is then its best match.
  build: >-
    Walk from left to right, and push a day if the stack is empty or if the day has less than the top. Then walk from right to left. While the stack is not empty and the top has at most as many lengths as the current day, compare the distance with the best one and pop. Print the best distance.
  corners: >-
    Two equal days count as a pair. If the numbers always fall, each day only finds itself, and the distance is 0. When you walk back, a day can meet a start that lies behind it. The distance is negative then, so it never wins.
complexity:
  time: O(n)
  space: O(n)
  why: Each day enters the stack at most once and leaves it at most once. The second walk looks at each day once.
method:
  name: Falling starts, ends from the back
  spot:
    - The largest distance between two places
    - A condition compares the two values
    - An earlier and smaller start is always better
  steps:
    - Keep only the starts that are lower than all before.
    - Walk through the ends from the back.
    - Take off each start that fits, and measure.
    - Never look at this start again.
  why: >-
    Suppose that some day is not lower than an earlier day. Then every partner of it also fits the earlier day, and the distance is larger there. So days that are not on the stack are never needed as a start. Now look at a start when it is removed. The current day is the first one from the back that fits it, so no larger distance is possible for this start. If the top does not fit the current day, no other start on the stack fits it either, because all of them are higher. So nothing is missed when you go on.
ways:
  - name: Walk back for each day
    time: O(n²)
    note: Short and easy. Good for testing.
  - name: Sort the days
    time: O(n × log n)
    note: Sort by lengths, and by day if they are equal. Then walk through them and keep the smallest day so far. The distance to it is a candidate.
  - name: Best from the right
    time: O(n)
    note: Store for each day the best day from there to the end. Then two pointers move only forward.
  - name: Falling stack
    time: O(n)
    note: Two short walks.
tips:
  - For the largest distance, start at the far ends. The first hit is the best one.
  - Ask which candidates are beaten by another one in every situation, and throw them away at once.
  - This stack is not emptied while you walk forward. It is only built there, and it is used on the way back.
twists:
  - change: The later day must be strictly better.
    then: Pop only if the top has less than the current day. New lows are still the only useful starts.
  - change: The later day must have at least d lengths more.
    then: Compare the current day with the top plus d. The rest stays the same.
  - change: You look for the longest stretch with an average of at least a.
    then: Subtract a from each day and make running totals. A good stretch is a pair of totals in which the later one is not smaller, so it is this task again.
practice:
  name: Maximum Width Ramp
  url: https://leetcode.com/problems/maximum-width-ramp/
bug:
  hints:
    - In the samples, no two days of an important pair are equal.
    - There are two days with 5 lengths each. How far are they apart, and was the second one at least as good?
  broken: 'while (starts.length > 0 && lengths[starts[starts.length - 1]] < lengths[day]) {'
  fixed: 'while (starts.length > 0 && lengths[starts[starts.length - 1]] <= lengths[day]) {'
  why: Two equal days are a valid pair, because the later one was at least as good. The broken line asks for a day that is really better.
---
A swimmer goes to the pool every day and writes down how many lengths they swim.

On a rainy evening, the swimmer looks at the notes from the last `n` days. They want to say a sentence like this one: "Today I am at least as good as I was that long ago!"

So find two days for which the later day has at least as many lengths as the earlier day. The two days should be as far apart as possible.

## Input

The first line has `n`. The second line has `n` numbers, the lengths of each day from the first to the last.

## Output

Print the number of days from the earlier day to the later one, so neighbouring days have the distance `1`. If there is no such pair, print `0`.

## Limits

- `1 ≤ n ≤ 300,000`
- each number is from `0` to `1,000,000,000`
