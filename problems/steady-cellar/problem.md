---
title: Steady cellar
level: medium
topic: queues
added: 2026-12-28T21:24:00+06:00
summary: Cheese ripens only while the cellar stays steady. Find the longest stretch of hours that is calm enough.
time: 2
memory: 256
samples: 2
notes:
  - From hour 2 to hour 5 the values are 6, 7, 5 and 6. The warmest and the coldest are 2 apart. Every longer stretch has a wider gap.
  - With a gap of 0, all values must be equal. The first two hours are the only pair.
hints:
  - A stretch is judged only by its warmest and its coldest hour. What happens to these two when the stretch grows by one hour?
  - Growing can only widen the gap, and shrinking can only close it. So move two ends to the right. The hard part is the maximum after the left end has moved.
  - Keep a list of hours that could still become the warmest. When a warmer hour arrives, every older and colder one can go. Do the same for the coldest.
quiz:
  options: [heaps, stacks, segment-trees]
  tell: >-
    You need the maximum and the minimum of a window that slides. Old values leave at one end, new values push weaker ones out at the other end. A list with two open ends does exactly that.
thinking:
  limits: >-
    200,000 hours make 20 billion stretches. You have time for one pass, and each hour may cost only a few steps.
  slow: >-
    Fix the first hour and extend the stretch while you update the warmest and the coldest value. When the gap gets too wide, you start again one hour later and read almost the same values once more.
  pattern: >-
    A maximum is easy to update when values arrive, but hard when they leave. The way out is to remember who comes next. An hour that is older **and** colder than another one can never be the warmest again, so forget it.
  build: >-
    Keep two queues of hours, one with falling values for the warmest and one with rising values for the coldest. The front of each queue is the current extreme. Add the new hour to both. While the two fronts are too far apart, move the start and drop a front that has fallen out.
  corners: >-
    Weaker hours leave at the back, old hours leave at the front. The back must never run past the front. For equal lengths the earliest stretch counts, so only a longer one may replace the best.
complexity:
  time: O(n)
  space: O(n)
  why: Every hour enters each queue once and leaves it at most once.
method:
  name: A queue of candidates
  spot:
    - A window slides to the right
    - You need its largest or smallest value at all times
    - Old values leave in the order in which they came
  steps:
    - Before you add a value, remove all weaker ones at the back. They are older and can never win again.
    - Add the new position at the back.
    - When the window moves, drop the front if it has left the window.
    - The front is the best value of the window.
  why: >-
    If one value is older and weaker than another, it leaves first and never wins while the other is there. So removing it is safe. What stays is sorted, so the best is at the front. The longest stretch is found because its gap can only grow with more hours: once a start is too early for one end, it is too early for all later ends.
ways:
  - name: Every start with a running maximum
    time: O(n²)
    note: Up to about 20,000 hours.
  - name: Two heaps, or a sorted set
    time: O(n log n)
    note: Easy with a library. Old values are thrown away late.
  - name: Two queues
    time: O(n)
    note: Each hour enters and leaves each queue at most once.
tips:
  - Store positions, not values. Only a position tells you whether it has left the window.
  - Use an array and two numbers for front and back. Removing the first item of an array can be slow.
  - Test rising values, falling values and equal values. Each one empties a different end.
twists:
  - change: The largest value in each window of length `m`
    then: One queue, and drop the front when it is `m` places old.
  - change: The best total with steps of at most `m`
    then: Put the best totals into the queue in place of the values.
  - change: The shortest stretch with a sum of at least `s`, with negative values
    then: Use a queue of running totals, and take from the front as soon as the sum is large enough.
practice:
  name: Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit
  url: https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/
bug:
  hints:
    - The samples are short, and few hours leave at the front. Try a list that jumps up, and later drops below everything before.
    - When may an hour be taken from the back of a queue? Think about what is left between front and back.
  broken: while (coldBack > 0 && hours[cold[coldBack - 1]] >= hours[hour]) coldBack--
  fixed: while (coldBack > coldFront && hours[cold[coldBack - 1]] >= hours[hour]) coldBack--
  why: Places before the front hold hours that have already left. The broken line keeps removing them, so the back ends up before the front, and the front points at an old hour.
---
A cheese maker measures the temperature of the cellar every hour. The cheese ripens well only while the cellar is steady.

A stretch is one or more hours in a row. It is steady when its warmest and its coldest hour are at most `d` degrees apart. Find the longest steady stretch.

## Input

The first line has `n` and `d`. The second line has the temperature of each hour, in order.

## Output

Print two numbers: the length of the longest steady stretch, and the hour in which it starts. Hours are counted from `1`. If several stretches are equally long, take the earliest.

## Limits

- `1 ≤ n ≤ 200,000`
- `0 ≤ d ≤ 1,000,000,000`
- Every temperature is between `0` and `1,000,000,000`
