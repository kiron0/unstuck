---
title: Market rounds
level: easy
topic: greedy
added: 2026-12-28T21:27:00+06:00
summary: Every market stall must be open during a full inspection round. Find the fewest rounds that check them all.
time: 2
memory: 256
samples: 2
notes:
  - A round from minute 3 to 5 checks the first two stalls. A round from 8 to 10 checks the last one.
  - One round from minute 6 to 7 catches all three stalls.
hints:
  - A stall must be open for the whole round. In which minutes can a round start, so that it still checks this stall?
  - Every stall gives a range of good start minutes. You want the fewest minutes that touch all ranges. Which range forces your hand first?
  - Take the range that ends first. Some round must start in it, and the best start is its very last minute. Skip every range that this minute touches, then repeat.
quiz:
  options: [heaps, two-pointers, dynamic-programming]
  tell: >-
    You choose as few points as possible so that every range contains one. Sorting by the end and always taking the last possible moment is safe, because an earlier start can only miss more.
thinking:
  limits: >-
    200,000 stalls. Sorting is fine, and then there should be one pass. The minutes go up to a billion, so you cannot try every minute.
  slow: >-
    Try every start minute, take the one that checks the most stalls, and repeat. That is slow, and it is not even right: the most popular minute can leave two lonely stalls behind.
  pattern: >-
    Look for the choice that is forced. The range that ends first needs a round, and it cannot wait. Within this range, a later start touches every other range that an earlier start would touch. So the last minute is never worse.
  build: >-
    A stall that is open from `a` to `b` can be checked by a round that starts between `a` and `b - w`. Sort the stalls by closing time. Remember the start of the last round. If the next stall opens after that start, it was missed, so begin a new round at its last good minute.
  corners: >-
    A round may start in the same minute in which a stall opens. Sort by the closing time and not by the opening time. A stall that opens early can close very late, and then it says nothing about when to start.
complexity:
  time: O(n log n)
  space: O(n)
  why: One sort, then one look at each stall.
method:
  name: The last possible moment
  spot:
    - You want the fewest points that touch every range
    - Each range must be served by some point
    - Waiting as long as possible costs nothing
  steps:
    - Turn each item into a range of allowed moments.
    - Sort the ranges by their end.
    - Take the first range that no point touches yet, and put a point at its very end.
    - Go on with the next range that is not touched.
  why: >-
    Some point must lie in the range that ends first. Move this point to the end of the range. Any other range it touched ends later, so it still touches it. So one of the best plans begins with our point, and the same argument works for the rest. There is also a proof from the other side: the ranges that got their own point do not overlap, so each needs one.
ways:
  - name: Try every set of moments
    time: O(2ⁿ × n)
    note: Up to about 20 stalls. The ends of the ranges are enough.
  - name: The most popular moment first
    time: O(n²)
    note: Sounds good, and is wrong.
  - name: Sort by the end
    time: O(n log n)
    note: One sort, one pass.
tips:
  - When a greedy rule seems right, look for a small case that breaks it. Three or four ranges are often enough.
  - 'Decide what happens at the border: does a point at the very end still count? Here it does.'
  - Ranges with the same end can come in any order.
twists:
  - change: The most stalls that never overlap
    then: The same sort. Take each stall that starts after the last one you took has closed.
  - change: Each stall needs two rounds
    then: Keep the last two moments, and add as many as are missing, as late as possible.
  - change: Cover a whole day with the fewest stalls
    then: Sort by the start, and always take the one that reaches farthest.
practice:
  name: Minimum Number of Arrows to Burst Balloons
  url: https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/
bug:
  hints:
    - What if the stall that opens first is open all day?
    - Which stall cannot wait any longer, the one that opened first or the one that closes first?
  broken: stalls.sort((one, other) => one[0] - other[0])
  fixed: stalls.sort((one, other) => one[1] - other[1])
  why: Sorted by opening time, a stall that is open all day comes first and pushes the round to the end of the day. All stalls that have closed by then are missed.
---
A market has `n` stalls. Stall `i` is open from minute `a` to minute `b`. An inspector has to check all of them.

In one round, inspectors walk through the whole market for exactly `w` minutes. A round that starts at minute `t` ends at minute `t + w`, and it checks every stall that is open during **all** of that time. Rounds may overlap. Find the fewest rounds that check every stall.

## Input

The first line has `n` and `w`. Each of the next `n` lines has `a` and `b` for one stall.

## Output

Print the fewest rounds.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ w ≤ 1,000,000`
- `0 ≤ a < b ≤ 1,000,000,000`
- Every stall is open for at least `w` minutes
