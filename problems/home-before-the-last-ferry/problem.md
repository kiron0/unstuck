---
title: Home before the last ferry
level: medium
topic: shortest-paths
added: 2027-01-02T18:18:00+06:00
summary: Each town takes a fee, and the ferry leaves soon. What is the cheapest way that is fast enough?
time: 1
memory: 256
samples: 2
notes:
  - The way over town 2 costs 1 + 1 + 1 = 3, but it takes 20 minutes. The way over town 3 takes 9 minutes and costs 1 + 5 + 1 = 7.
  - The only road takes 8 minutes, and the ferry leaves after 7 minutes.
hints:
  - The cheapest way to a town may be too slow. Is it enough to keep one way for each town?
  - There are at most 1,000 minutes. What if you ask for each town and each minute what the smallest fee is?
  - Go through the minutes in order. From a town at minute t, where can you be, and at which minute? Why is everything about minute t known by then?
quiz:
  options: [dynamic-programming, graphs, greedy]
  tell: >-
    The cheapest way through a network is asked, but with a second limit. So each place needs one answer for each amount of time.
thinking:
  limits: >-
    There are at most 1,000 towns, 1,000 roads and 1,000 minutes. So you can look at each road for each minute, which is about 2,000,000 steps.
  slow: >-
    Walk through the network in all possible ways until the time is over.
  pattern: >-
    Cheap and fast do not go together. So do not throw away a way only because another one is cheaper, because it may be slower.
  build: >-
    Make a table with the smallest fee for each minute and each town, and fill it with infinity. At minute 0, you are in town 1, and its fee is paid. Go through the minutes from 0 on. If a town can be reached at this minute, try each of its roads. The arrival is this minute plus the minutes of the road. If the arrival is not after the ferry leaves, the new fee is the old one plus the fee of the next town. Keep it if it is smaller than the one in the table. At the end, take the smallest fee of town n over all minutes.
  corners: >-
    Arriving exactly when the ferry leaves is early enough. The fee of the first town and of the last town count too. There can be several roads between two towns, with different times. If no way is fast enough, print -1.
complexity:
  time: O(t × (n + m))
  space: O(t × n)
  why: Here t is the number of minutes. Each road is tried twice for each minute, once in each direction.
method:
  name: One answer for each place and time
  spot:
    - Two kinds of costs, one of them with a limit
    - The limit is a small number
    - Each step uses up some of the limit
  steps:
    - Ask for each place and each used amount.
    - Go through the amounts from small to large.
    - Try all steps that stay in the limit.
    - Take the best one over all amounts.
  why: >-
    Each road takes at least one minute. So the best fee for a town at minute t depends only on entries for earlier minutes, and these are complete when we get to t. Now look at any way that arrives at a town at minute t. Its last road comes from some neighbour at an earlier minute, and the table holds the smallest fee for this neighbour and this minute. Using the best way to the neighbour and then the same road gives the same arrival and a fee that is not higher. So the table really holds the smallest fees. Every way that is fast enough ends at town n at some minute up to the limit, so the smallest of these entries is the answer. Walking in circles is allowed but never helps, because it costs fees and time.
ways:
  - name: All ways
    time: O(mⁿ)
    note: Good for testing with few towns.
  - name: Table of minutes and towns
    time: O(t × (n + m))
    note: Short, and the running time is always the same.
  - name: Cheapest first
    time: O(t × m × log(t × m))
    note: Use a heap by fee. Visit a town again only if the new way is faster than all ways before. Often much faster in practice.
tips:
  - With two kinds of costs, one best value for each place is not enough.
  - Put the cost with the small limit into the table.
  - If each step moves forward in time, go through the times in order, and no heap is needed.
twists:
  - change: The time limit is 1,000,000,000 minutes.
    then: The table is too large. If the fees are small, swap the roles, and ask for the smallest time for each town and each fee.
  - change: You can wait in a town for free.
    then: Nothing changes, because waiting never makes a way cheaper.
  - change: Roads also cost money.
    then: Add the price of the road to the fee of the next town.
practice:
  name: Minimum Cost to Reach Destination in Time
  url: https://leetcode.com/problems/minimum-cost-to-reach-destination-in-time/
bug:
  hints:
    - In the samples, nobody arrives exactly when the ferry leaves.
    - Take one road with 5 minutes, and a ferry that leaves after 5 minutes. Can you catch it?
  broken: 'if (arrival >= limit) continue'
  fixed: 'if (arrival > limit) continue'
  why: You may arrive at the last minute. The broken line throws these ways away.
---
You are in town 1 and want to go home. Your ferry leaves from town `n` after exactly `t` minutes. If you arrive in town `n` at this minute or earlier, you can take it.

Roads connect the towns, and you can use each road in both directions. For each road, you know how many minutes it takes. Each town takes a fee each time you come through it, also town 1 at the beginning and town `n` at the end.

What is the smallest total fee, if you want to catch the ferry?

## Input

The first line has `n`, `m` and `t`. The second line has the fees of the `n` towns. Then `m` lines follow with `a`, `b` and `c`. A road between the towns `a` and `b` takes `c` minutes.

## Output

Print the smallest total fee. If you cannot catch the ferry, print -1.

## Limits

- `2 ≤ n ≤ 1,000`
- `1 ≤ m ≤ 1,000`
- `1 ≤ t ≤ 1,000`
- the fees and the minutes are from `1` to `1,000`
- a road always connects two different towns, and there can be several roads between the same two towns
