---
title: Stalls for every club
level: medium
topic: binary-search
added: 2027-01-02T05:16:00+06:00
summary: Market stalls get ready on different days, and each club needs k next to each other. From which day on do all fit?
time: 1
memory: 256
samples: 2
notes:
  - On day 5, the stalls 2 to 5 are ready. One club takes the stalls 2 and 3, and the other one takes 4 and 5. On day 4, only three stalls are ready.
  - Three clubs with two stalls each need six stalls, but there are only five.
hints:
  - Suppose somebody tells you a day. How can you find out in one walk along the street if all clubs fit?
  - If all clubs fit on some day, what about the day after it? What does this mean for the search?
  - You do not have to try every day between 1 and 1,000,000,000. On which days can the answer change at all?
quiz:
  options: [two-pointers, greedy, queues]
  tell: >-
    If a day is enough, every later day is enough too. And checking one fixed day is easy. So the first good day can be found by halving.
thinking:
  limits: >-
    There are up to 200,000 stalls, and the days go up to 1,000,000,000. Checking a day takes one walk, and about 18 to 30 walks are fine.
  slow: >-
    Go through the days one by one, and count for each day how many clubs fit.
  pattern: >-
    Once a stall is ready, it stays ready. So the number of clubs that fit can only grow from day to day.
  build: >-
    If m × k is larger than n, the answer is -1. Otherwise, sort the days, because only on these days something changes. Halve the sorted list. For a day, walk along the street and count how many ready stalls stand next to each other. When k of them are together, count one club and begin at 0 again. At a stall that is not ready, begin at 0 too. If at least m clubs fit, try earlier days, and otherwise later ones.
  corners: >-
    All ready stalls in one row of neighbours can serve more than one club. A stall that is not ready breaks the row, so the total number of ready stalls is not enough. The product m × k can be large. On the last day, everything is ready, so if there are enough stalls, there is always an answer.
complexity:
  time: O(n × log(n))
  space: O(n)
  why: Sorting takes this time, and each of the log(n) checks is one walk along the street.
method:
  name: Guess the day, check with one walk
  spot:
    - The first time when something works
    - Once it works, it always works
    - Checking one time is easy
  steps:
    - Write a check for a fixed value.
    - Be sure that yes never turns into no again.
    - List the values where something changes.
    - Halve until one value is left.
  why: >-
    Take a fixed day. In a row of r ready neighbours, at most r divided by k clubs fit, rounded down. Filling the row from the left reaches exactly this number, so the walk counts the most clubs that can fit. From one day to the next one, ready stalls stay ready, so every plan that works on a day also works later. So the days are split into bad ones first and good ones after them, and halving finds the first good one. Between two days on the list, no stall gets ready, so the first good day must be on the list.
ways:
  - name: Day by day on the list
    time: O(n²)
    note: Check each day on the sorted list. Good for testing.
  - name: Open the stalls one by one
    time: O(n × log(n))
    note: Go through the stalls in the order of their days, and join neighbours that are ready. Each time, update how many clubs fit. This needs groups, but no guessing.
  - name: Halve the sorted days
    time: O(n × log(n))
    note: Only the walk and a few lines for halving.
tips:
  - If a question asks for the first time when something works, first write the check for a fixed time.
  - Look for values that really change something. Here, these are the days in the input.
  - Filling up from the left is best when all groups have the same size.
twists:
  - change: The clubs need rows of different lengths.
    then: The check gets hard, because the rows must be packed well. With few clubs, go through sets of clubs.
  - change: A club can also take stalls that are not next to each other.
    then: Then only the number of ready stalls counts. Sort the days and take the one at place m × k.
  - change: Each stall is only open for some days.
    then: A good day can be followed by a bad one, so halving is not possible. Move over the days and update the rows.
practice:
  name: Minimum Number of Days to Make m Bouquets
  url: https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/
bug:
  hints:
    - In sample 1, the ready stalls stand next to each other on the best day.
    - Take three stalls that get ready on the days 1, 9 and 1. One club needs two stalls next to each other. What does the broken code say?
  broken: 'else if (run === k) run = 0'
  fixed: 'else run = 0'
  why: A stall that is not ready must break the row. The broken line keeps counting over the gap.
---
Along a street, there are `n` market stalls in a row. Stall `i` gets ready on day `d`, and from this day on, it can be used.

There are `m` clubs, and each one needs exactly `k` stalls that are directly next to each other. Two clubs cannot share a stall.

What is the first day on which there is room for all clubs at the same time?

## Input

The first line has `n`, `m` and `k`. The second line has `n` numbers, the day on which each stall gets ready.

## Output

Print the first day on which all clubs fit. If this never happens, print `-1`.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ m, k ≤ 200,000`
- each day is from `1` to `1,000,000,000`
