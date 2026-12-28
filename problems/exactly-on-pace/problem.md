---
title: Exactly on pace
level: easy
topic: prefix-sums
added: 2026-12-28T15:20:00+06:00
summary: Count the stretches of days on which a cyclist rides exactly k kilometres a day on average.
time: 2
memory: 256
samples: 2
notes:
  - The stretches are day 4 alone, days 2 to 3 and days 2 to 4.
  - Every day is far below the pace, so no stretch can reach it.
hints:
  - An average needs a sum and a length. Can you change the numbers so that you only need the sum?
  - Subtract `k` from every day. A stretch has the right average exactly when its new sum is `0`.
  - Keep a running total of the new numbers. A stretch sums to `0` when the total is the same before and after it. Count how often each total has appeared.
quiz:
  options: [two-pointers, dynamic-programming, binary-search]
  tell: >-
    You count stretches by their sum, and the sum of a stretch is the difference of two running totals. Two pointers do not work, because a longer stretch can be above or below the pace.
thinking:
  limits: >-
    200,000 days make 20 billion stretches. You have time for about one pass, so each day has to count all the stretches that end on it at once.
  slow: >-
    Fix the first day and extend the stretch while you add up the distance. That is two loops. Every start adds the same days again, only with a different beginning.
  pattern: >-
    "Average is exactly `k`" is awkward because the length changes. After you subtract `k` from every day, it becomes "sum is exactly `0`", and the length is gone. An average question is often a sum question in disguise.
  build: >-
    Let `lead` be the running total of `day - k`. It says how far ahead of the pace the rider is. If `lead` had the same value earlier, the days in between were exactly on pace. So look up how often this value has appeared, add that to the answer, then record it once more.
  corners: >-
    The total before the first day is `0`, and it counts as seen once. Without it you miss every stretch that starts on day 1. Totals can be negative, so use a map and not an array.
complexity:
  time: O(n)
  space: O(n)
  why: One lookup and one insert per day in a hash map.
method:
  name: Equal running totals
  spot:
    - You count stretches with an exact sum
    - Values can be negative, or become negative
    - An average turns into a sum after you subtract it
  steps:
    - Change the values so that you look for the sum `0`. Here, subtract `k` from each day.
    - Keep a running total.
    - A stretch has the sum `0` when the total is the same before and after it. So add how often this total has appeared.
    - Then record the total once more. The total `0` counts as seen before the first day.
  why: >-
    The sum of a stretch is the total at its end minus the total before its start. It is `0` exactly when both are equal. For each end, the map knows every possible start before it, so each stretch is counted once, at its last day.
ways:
  - name: Every start, every end
    time: O(n²)
    note: Up to about 20,000 days.
  - name: Sort the running totals and count equal ones
    time: O(n log n)
    note: Needs no map. A group of `c` equal totals gives `c × (c - 1) / 2` stretches.
  - name: A map of totals
    time: O(n)
    note: One pass.
tips:
  - Forgetting the total `0` at the start is the classic mistake. Test one single day that is on pace.
  - First ask whether two pointers would work. They need sums that only grow with length, and that fails as soon as values can be negative.
  - The totals reach 200 trillion here. That needs 64 bits in C++.
twists:
  - change: The longest stretch, not the number
    then: Store the first place of each total, and never overwrite it.
  - change: The average must be at least `k`
    then: Count the pairs of totals where the later one is not smaller. A Fenwick tree over the sorted totals does it.
  - change: Exactly `c` rainy days in a stretch
    then: Write `1` for rain and `0` for sun, and look for the total minus `c` in the map.
practice:
  name: Good Subarrays
  url: https://codeforces.com/problemset/problem/1398/C
bug:
  hints:
    - Try a single day with exactly the right distance.
    - What is the lead before the first day, and has the code seen it?
  broken: const seen = new Map<number, number>()
  fixed: const seen = new Map<number, number>([[0, 1]])
  why: A stretch that starts on day 1 begins with a lead of `0`. The map has to know about that `0` before the loop starts, or all of these stretches are missed.
---
A cyclist writes down how many kilometres they ride each day. Their trainer has set a pace of `k` kilometres a day.

A stretch is one or more days in a row. It is on pace when its average is **exactly** `k`. Count the stretches that are on pace.

## Input

The first line has `n` and `k`. The second line has the distance of each day, in order.

## Output

Print the number of stretches that are on pace.

## Limits

- `1 ≤ n ≤ 200,000`
- `k` and every distance are between `0` and `1,000,000,000`
