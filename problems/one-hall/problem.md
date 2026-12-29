---
title: One hall
level: medium
topic: dynamic-programming
added: 2026-12-29T04:17:00+06:00
summary: Many people want to rent the same hall. Accept the requests that bring the most money and do not overlap.
time: 2
memory: 256
samples: 2
notes:
  - Accept requests 1, 3 and 4 for 30, 20 and 10 coins. The second request pays the most, but it blocks two others.
  - The long request pays more than the short one inside it, so take only the long one.
hints:
  - Look at the request that ends last. It is either accepted or not. What is left in each case?
  - If you accept it, all requests that end before it starts are still possible, and no others. If the requests are sorted by their last day, these are the first few in the list.
  - Let `best[i]` be the most money from the first `i` requests in this order. For each request, find with binary search how many end before it starts.
quiz:
  options: [greedy, stacks, heaps]
  tell: >-
    Each request has a value of its own, so simple rules like the earliest end fail. But if you sort by the end, the decision about the last request leaves a shorter list of the same kind.
thinking:
  limits: >-
    200,000 requests, and days up to a billion. You cannot make a table for all days, and comparing all pairs of requests takes 40 billion steps. Sorting and a binary search for each request are fine.
  slow: >-
    Try every set of requests that do not overlap. Or, for each request, look at all earlier ones to find what fits before it. The second way is right but too slow.
  pattern: >-
    Sort by the last day. Then everything that fits before a request is a beginning of the list. So one number for each beginning is enough, the most money it can bring. A request either stays out, and the value is that of the list without it, or it is accepted, and its fee is added to the value of a shorter beginning.
  build: >-
    Sort the requests by their last day, and start with `best[0] = 0`. For request `i`, search for the number `j` of requests whose last day is before its first day. Then `best[i + 1]` is the larger one of `best[i]` and `best[j]` plus the fee. The last value is the answer.
  corners: >-
    The hall is taken on the last day too. So a request that starts on the day on which another one ends does not fit. The sum can reach 2 × 10^14. Several requests can end on the same day, and their order does not matter.
complexity:
  time: O(n log n)
  space: O(n)
  why: Sorting and one binary search for each request.
method:
  name: Take it or leave it
  spot:
    - Things with a start, an end and a value
    - They must not overlap, and the total value counts
    - After sorting, what fits before a thing is a beginning of the list
  steps:
    - Sort by the end.
    - For each thing, find how many end before it starts.
    - Compare the best value without it to its own value plus the best of that beginning.
    - Keep the larger one, and go on.
  why: >-
    Take the best choice from the first `i + 1` requests. If it does not use the last one, it is a best choice from the first `i`. If it does, the others all end before it starts, so they are among the first `j`, and they must be a best choice there. Both cases are compared, and all values they need are known already.
ways:
  - name: All sets
    time: O(2^n)
    note: Up to about 20 requests.
  - name: Always the highest fee, or always the earliest end
    time: O(n log n)
    note: Both are wrong when the fees differ.
  - name: A value for each day
    time: O(n log n + days)
    note: Good if there are at most a few million days.
  - name: Sorted requests and binary search
    time: O(n log n)
    note: Works for any days.
tips:
  - If all fees were equal, the earliest end would win. Always check which small change breaks a greedy rule.
  - Decide clearly whether the ends belong to the time, and test two requests that touch.
  - Days that nobody asks for do not matter. Work with the requests, not with the calendar.
twists:
  - change: Which requests are accepted?
    then: Walk back from the end. If the value changed at a request, it was accepted, so jump to its `j`.
  - change: At most `k` requests may be accepted
    then: Keep a second number in the table, for how many were accepted so far.
  - change: There are two halls
    then: This table is not enough any more. It becomes a flow problem with costs, or a table over two ends for small lists.
practice:
  name: Projects
  url: https://cses.fi/problemset/task/1140
bug:
  hints:
    - In the samples, no request starts on the day on which another one ends.
    - Is the hall free on the last day of a request?
  broken: 'if (requests[middle][1] <= first) low = middle + 1'
  fixed: 'if (requests[middle][1] < first) low = middle + 1'
  why: The hall is still taken on the last day of a request. The broken line lets the next one start on the same day.
---
There is one hall in a small town, and `n` people want to rent it. Each request has a first day, a last day and a fee. The hall is taken on all days from the first to the last, both included.

The town can accept or refuse each request, but on each day at most one person can have the hall. Find the most money the town can earn.

## Input

The first line has `n`. Each of the next `n` lines has the first day, the last day and the fee of one request.

## Output

Print the largest possible sum of fees.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ first day ≤ last day ≤ 1,000,000,000`
- Every fee is between `1` and `1,000,000,000`
