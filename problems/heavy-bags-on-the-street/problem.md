---
title: Heavy bags on the street
level: hard
topic: dynamic-programming
added: 2026-12-30T18:30:00+06:00
summary: Bring parcels to the houses of a street in k trips. Heavy bags make you very tired. Split them well.
time: 2
memory: 256
samples: 2
notes:
  - The bags have the weights 2 + 3 + 1 = 6 and 5. This makes 36 + 25 = 61. With the bags 2 + 3 and 1 + 5, it also makes 25 + 36 = 61. No other split is better.
  - Each house gets its own trip, so the result is 16 + 1 + 9.
hints:
  - Suppose that the last trip starts at a certain house. What is the best way for all houses before it? This is the same question with one trip less.
  - The table has a number for each count of trips and each house. Filling one entry means trying all starts of the last trip. Do these best starts have an order?
  - If you go to a house further down the street, the best start of the last trip never moves back. So find the best start for the house in the middle first. It limits the search for all houses before and after it.
quiz:
  options: [greedy, two-pointers, union-find]
  tell: >-
    A row is split into a fixed number of parts, and each part has a cost. The best result for the first houses is used again for longer beginnings.
thinking:
  limits: >-
    There are up to 5,000 houses and 500 trips. Trying all starts for each entry of the table makes about 6,000,000,000 steps. You need about 12 steps for each entry, not thousands.
  slow: >-
    For each number of trips and each house, try all starts of the last trip. With totals from the start of the street, each try needs one step. This is fine for about 500 houses.
  pattern: >-
    The cost is the square of a sum. For a longer street, a last trip that starts early grows faster than one that starts late. So once a late start is better, it stays better.
  build: >-
    Fill the table row by row, one more trip in each row. For one row, take the middle house and try all allowed starts. Remember the best one. For all houses before the middle, the best start is not later, and for all houses after it, it is not earlier. Do the same for both halves with the smaller ranges. On each level of halving, all ranges together have about n starts.
  corners: >-
    Each trip must have at least one house, so with k trips there are at least k houses. The first trip starts at the first house. The cost can reach 625,000,000,000,000, so use 64 bits in C++.
complexity:
  time: O(k × n log n)
  space: O(n)
  why: Each of the k rows has about log n levels, and on each level about n starts are tried. Only the last two rows are stored.
method:
  name: Halve the row, narrow the starts
  spot:
    - A row is split into k parts
    - The cost grows faster for longer parts
    - The best start of the last part never moves back
  steps:
    - Write the slow table first.
    - Print the best starts and check that they are in order.
    - Solve the middle entry with a full search in its range.
    - Solve both halves with the parts of the range before and after the best start.
  why: >-
    Take two starts, an early one and a late one, and move the end of the last trip further. Both bags get the same extra weight w. A bag with the weight s then costs 2 × s × w + w × w more. The early start has the heavier bag, so its cost grows more. If the late start was at least as good before, it still is now. So for a later house, there is always a best start that is not earlier. This means that the narrow ranges always contain a best start, and the result is the same as with the full search.
ways:
  - name: Full table
    time: O(k × n²)
    note: Easy to write and right for all costs.
  - name: Halve the row
    time: O(k × n log n)
    note: Works for every cost with best starts in order, also when there is no formula with lines.
  - name: Earlier results as lines
    time: O(k × n)
    note: The square can be opened, and then each start is a line. The lines come in order, so a queue is enough.
tips:
  - Print the best starts of the slow table for some random tests. If they are always in order, halving is worth a try, and then you can look for the proof.
  - Fill a whole row before you begin the next one. The halving jumps around in the row, so it may only read the row before.
  - When two starts are equally good, any of them can be used. The order still holds.
twists:
  - change: You can use as many trips as you like, but each one costs a fixed amount.
    then: One row is enough. Each entry uses entries of the same row, so use lines in place of halving.
  - change: The number of trips is very large, up to the number of houses.
    then: Give each trip a price and search for the price that leads to exactly k trips.
  - change: The largest bag should be as light as possible.
    then: No table is needed. Guess the largest weight and count the trips.
practice:
  name: Subarray Squares
  url: https://cses.fi/problemset/task/2086
bug:
  hints:
    - The broken version gives results that are too large for some streets.
    - Two neighbouring houses can have the same best start of the last trip. Is this start still allowed for the second one?
  broken: 'fill(middle + 1, to, best + 1, high)'
  fixed: 'fill(middle + 1, to, best, high)'
  why: The best start for later houses is not earlier, but it can be the same. The broken line removes exactly this start, and then a worse one is taken.
---
In a long street, there are `n` houses in a row. Each house gets one parcel, and you know the weight of each one.

You bring the parcels in `k` trips. In each trip, you carry one bag with the parcels for some neighbouring houses. The first trip starts with the first house, and each later trip begins where the last one has ended. Each trip brings at least one parcel.

Heavy bags are hard to carry. A bag with the weight `s` makes you tired by `s × s`. So two bags with the weight 5 are much better than one with the weight 10.

Choose the trips so that the total is as small as possible.

## Input

The first line has `n` and `k`. The second line has the weights of the `n` parcels in the order of the houses.

## Output

Print the smallest possible total.

## Limits

- `1 ≤ n ≤ 5,000`
- `1 ≤ k ≤ 500`, and `k` is not larger than `n`
- each weight is from `1` to `5,000`
