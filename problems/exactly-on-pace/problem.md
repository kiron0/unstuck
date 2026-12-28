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
