---
title: Full egg cartons
level: easy
topic: prefix-sums
added: 2026-12-31T00:30:00+06:00
summary: The hens lay some eggs each day. For which groups of days in a row do the eggs fill the cartons exactly?
time: 1
memory: 256
samples: 2
notes:
  - Day 4 alone gives 6 eggs. The days 2 and 3 also give 6, and the days 2 to 4 give 12. The longest group has 3 days.
  - No group of days gives a multiple of 10.
hints:
  - How can you get the eggs of the days 5 to 9 if you know the total after each day?
  - It is the total after day 9 minus the total after day 4. When can such a difference be divided by k?
  - Exactly if both totals have the same remainder after dividing by k. So count how often each remainder was there before, and remember its first day.
quiz:
  options: [two-pointers, dynamic-programming, number-theory]
  tell: >-
    You need sums over many groups of days in a row. Running totals turn each sum into a difference of two numbers.
thinking:
  limits: >-
    There are up to 200,000 days, and so about 20,000,000,000 groups of days. You cannot even look at each group once. One walk with a map is what fits.
  slow: >-
    For each first day, go to the right, add the eggs and check the sum. This works for about 5,000 days.
  pattern: >-
    A group fits if the total before it and the total at its end leave the same remainder. So you do not need the group itself, only two equal remainders.
  build: >-
    Walk through the days with a running total, and take its remainder. If this remainder was there before, each earlier time is the start of a group that ends today, so add their number. The earliest time gives the longest group that ends today. Then count today's remainder as well. Before the first day, the total is 0, and this remainder must already be in the map.
  corners: >-
    A group can begin on the first day, and for this you need the total 0 before day 1. A day without eggs is a fitting group of its own. With k = 1, every group fits. The count can be larger than 32 bits allow.
complexity:
  time: O(n)
  space: O(n)
  why: Each day needs one look into the map. The map has at most one entry for each day.
method:
  name: Equal remainders of running totals
  spot:
    - Sums over items in a row
    - The sum must be a multiple of something
    - You need the number of such stretches
  steps:
    - Start with the total 0 in the map.
    - Add the next item and take the remainder.
    - Add the number of earlier equal remainders.
    - Store the new remainder.
  why: >-
    The eggs from day i to day j are the total after day j minus the total after day i - 1. If both totals have the same remainder, the remainders cancel out, and the difference is a multiple of k. If they are different, something between 1 and k - 1 is left, so the difference is not a multiple. This means that fitting groups and pairs of equal remainders are the same thing. In the walk, each pair is counted once, at its later total.
ways:
  - name: Every group of days
    time: O(n²)
    note: Two short loops. Good for testing.
  - name: Sort all remainders
    time: O(n log n)
    note: Equal ones then stand together, and c of them give c × (c - 1) / 2 groups. No map is needed.
  - name: One walk with a map
    time: O(n)
    note: The shortest way, and it also gives the longest group.
tips:
  - Always ask what the total is before the first item. This one entry is what most people forget.
  - If numbers can be negative, make sure that the remainder is not negative. Add k and take the remainder again.
  - Keep only the remainder and not the full total. Then the numbers stay small, however many days there are.
twists:
  - change: The sum must be exactly s, and not a multiple of k.
    then: Store the totals themselves, and look for the total of today minus s.
  - change: One egg must be left over each time.
    then: Look for the remainder of today minus 1, and add k first if this is below 0.
  - change: You want the shortest group that fits.
    then: Store the last day of each remainder and not the first one.
practice:
  name: Subarray Divisibility
  url: https://cses.fi/problemset/task/1662
bug:
  hints:
    - In the samples, no fitting group begins on day 1.
    - The hens lay 2 and then 3 eggs, and a carton holds 5. With which total do you compare after day 2?
  broken: 'const seen = new Map<number, { first: number; count: number }>()'
  fixed: 'const seen = new Map([[0, { first: 0, count: 1 }]])'
  why: The broken line begins with an empty map. But the total 0 before day 1 is a real total. Without it, all groups that begin on the first day are missing.
---
On a farm, the hens lay some eggs every day. The eggs are sold in cartons, and each carton holds exactly `k` eggs.

The farmer wants to choose some days in a row, at least one, and pack all eggs of these days. Every carton must be full, and no egg may be left over. If there are no eggs at all on these days, this is fine too.

How many groups of days in a row are possible, and how many days does the longest one have?

## Input

The first line has `n` and `k`, the number of days and the size of a carton. The second line has the number of eggs on the days 1 to `n`.

## Output

Print the number of possible groups and the number of days of the longest one. If no group is possible, print `0 0`.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ k ≤ 1,000,000,000`
- the number of eggs on each day is from `0` to `1,000,000,000`
