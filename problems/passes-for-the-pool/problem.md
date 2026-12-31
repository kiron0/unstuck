---
title: Passes for the pool
level: medium
topic: dynamic-programming
added: 2026-12-31T21:22:00+06:00
summary: You know on which days you will swim. Cover all of them with passes for as little money as possible.
time: 3
memory: 256
samples: 2
notes:
  - A pass for 7 days on day 2 is enough for the days 2, 4, 5 and 7. For day 20, a pass for one day is the cheapest. This costs 9 + 3.
  - Here, the pass for 30 days is cheaper than two passes for one day.
hints:
  - Think of the last swimming day. It has to be covered by some pass. Which day would you like to be the last one of this pass?
  - It is best if the pass ends exactly on the last swimming day. Then it covers all swimming days shortly before too. Which smaller task is left?
  - Let cost(i) be the lowest price for the first i swimming days. For each kind of pass, find the first swimming day that it still covers when it ends on day i. The price is the cost of all days before this one plus the price of the pass. The first covered day only moves forward, so one pointer for each kind of pass is enough.
quiz:
  options: [greedy, two-pointers, binary-search]
  tell: >-
    Each choice covers a stretch at the end and leaves a shorter row of days. The best price for each beginning can be stored and used again.
thinking:
  limits: >-
    There are up to 200,000 swimming days and 10 kinds of passes, and the days go up to 1,000,000,000. So a table over all days of the calendar is too long. A table over the swimming days with a few steps for each kind is fine.
  slow: >-
    For each swimming day and each kind of pass, walk back day by day to find the first covered one. With long passes, this takes n² steps.
  pattern: >-
    What happened before the last pass does not matter for the future, only how much it cost. So the task for the first i days is built from tasks for fewer days. Each kind of pass gives one candidate.
  build: >-
    Start with cost(0) = 0. Go through the swimming days in order. For each kind of pass, move its pointer forward while the day at the pointer is too old to be covered together with today. Then the candidate is the cost of all days before the pointer plus the price. The smallest candidate is the cost up to today.
  corners: >-
    A pass for 7 days that ends today starts 6 days ago, not 7 days ago. The passes can have any prices, and a long pass can even be cheaper than a short one. Days without swimming cost nothing and need no pass.
complexity:
  time: O(n × k)
  space: O(n + k)
  why: For each of the n days and each of the k kinds, there is one comparison of prices. All pointers together move at most n × k steps.
method:
  name: Best price for each beginning, moving pointers
  spot:
    - Points on a line have to be covered
    - Pieces of a few lengths with fixed prices
    - The points are sorted
  steps:
    - Store the best price for each beginning.
    - Let the last piece end at the last point.
    - Find the first point that it covers with a pointer.
    - Take the cheapest kind of piece.
  why: >-
    Take a cheapest plan for the first i days. Some pass covers day i. Move this pass back in time until it ends on day i. It still covers day i, and it covers no fewer of the earlier swimming days than before, because later days are not part of the task. So there is a cheapest plan in which a pass ends on day i. The days that this pass does not cover are a beginning of the list, and the rest of the plan has to cover them, so it costs at least the best price for this beginning. The table tries all kinds of passes here, so it finds the best plan. The pointers never have to go back, because a later end means a later start of the pass.
ways:
  - name: Try all kinds for the first open day
    time: O(k^n)
    note: Buy a pass that starts on the first day that is not covered, and go on. With stored results, this becomes a table from the end.
  - name: Table over the calendar
    time: O(days × k)
    note: Easy when a year has only 365 days, but not possible here.
  - name: Binary search for the first covered day
    time: O(n × k × log n)
    note: Fast enough, and useful if the days do not come in order.
  - name: Table with moving pointers
    time: O(n × k)
    note: The same table, and each pointer only moves forward.
tips:
  - Choosing the cheapest price for a day is not always right. A pass that looks expensive can be the best one if many swimming days are close together.
  - Think of a pass as the range from the end minus its length, not included, to the end. Then there is no plus or minus 1 in the code.
  - If a border in the table moves only in one direction, use a pointer and not a search.
twists:
  - change: You want to know which passes to buy, and when.
    then: Store for each day the best kind and its pointer. Then walk back from the last day.
  - change: You can buy at most ten passes in total.
    then: Add the number of passes as a second value to the table.
  - change: You may skip a swimming day for a fine.
    then: Add one more candidate, the cost of the days before plus the fine.
practice:
  name: Minimum Cost For Tickets
  url: https://leetcode.com/problems/minimum-cost-for-tickets/
bug:
  hints:
    - In the samples, no two swimming days are exactly as far apart as a pass is long.
    - You swim on day 1 and on day 8. If a pass for 7 days starts on day 1, what is its last day?
  broken: 'while (days[first[kind]] < days[i] - length) first[kind]++'
  fixed: 'while (days[first[kind]] <= days[i] - length) first[kind]++'
  why: A pass for 7 days that ends on day 8 starts on day 2. The broken line also counts day 1, so each pass is valid for one day too many.
---
You love to swim, and you already know on which days you will go to the pool.

The pool sells `k` kinds of passes. A pass of one kind is valid for `l` days in a row, with the day on which you start it as the first one. It costs `p` coins. You can buy as many passes of each kind as you like, and you can start each of them on any day.

On every day on which you swim, you need a valid pass. What is the lowest total price?

## Input

The first line has `n` and `k`. The second line has the `n` days on which you swim, from the first to the last. Each of the next `k` lines has `l` and `p` for one kind of pass.

## Output

Print the lowest total price.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ k ≤ 10`
- the days are different and sorted, from `1` to `1,000,000,000`
- `1 ≤ l ≤ 1,000,000,000`
- `1 ≤ p ≤ 1,000,000,000`
