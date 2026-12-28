---
title: One free ride
level: medium
topic: shortest-paths
added: 2026-12-28T15:35:00+06:00
summary: You have a voucher for one free bus ride. Find the cheapest way across the country.
time: 2
memory: 256
samples: 2
notes:
  - Pay 3 for the bus from 1 to 2, then use the voucher for the bus that costs 8.
  - No bus goes to town 3.
hints:
  - The cheapest trip without the voucher may not be the cheapest trip with it. What do you need to know at each town besides the money spent?
  - It matters whether you still have the voucher. Treat "in this town with the voucher" and "in this town without it" as two different places.
  - Run Dijkstra on these places. Each bus gives two moves, pay and keep the voucher, or ride free and lose it.
quiz:
  options: [dynamic-programming, greedy, union-find]
  tell: >-
    You want the lowest total cost over roads with different prices, which is Dijkstra. The voucher is one more yes or no, so it becomes part of the place.
thinking:
  limits: >-
    50,000 towns and 100,000 buses. One or two runs of Dijkstra fit easily. A run for every bus that could be free does not.
  slow: >-
    Make each bus free in turn and find the cheapest trip again. That is right, but it does 100,000 searches that differ in one price.
  pattern: >-
    When a rule can be used once, add it to the state. The map gets a second copy, one for before the voucher and one for after. A free ride leads from the first copy to the second, and there is no way back.
  build: >-
    Number the states as `2 × town`, plus `1` once the voucher is gone. Start in town 1 with the voucher. From each state, try to pay for every bus. If the voucher is still there, try to ride free as well. The answer is the cost of the last town without the voucher.
  corners: >-
    Do not mix the two copies. Arriving with the voucher is worth something, even when it costs more than arriving without it. If the last town was never reached, print `-1`.
complexity:
  time: O(m log m)
  space: O(n + m)
  why: Dijkstra on two copies of the map.
practice:
  name: Flight Discount
  url: https://cses.fi/problemset/task/1195
bug:
  hints:
    - The best trip in the samples has two rides. Try three rides in a row, and make the last one very expensive.
    - Can it be good to reach a town at a higher price?
  broken: if (cost >= Math.min(best[state], best[state ^ 1])) return
  fixed: if (cost >= best[state]) return
  why: The broken line drops a trip that still has the voucher because a cheaper trip without it got there first. The voucher may save far more later on.
---
A country has `n` towns and `m` bus lines. Each line connects two towns, runs in both directions and has a fixed price.

You are in town `1` and want to get to town `n`. You have a voucher that makes **one** ride of your choice free. Find the lowest total price.

## Input

The first line has `n` and `m`. Each of the next `m` lines has `a`, `b` and `p`: a line between towns `a` and `b` with the price `p`.

## Output

Print the lowest total price, or `-1` if you cannot get to town `n`.

## Limits

- `2 ≤ n ≤ 50,000`
- `1 ≤ m ≤ 100,000`
- `1 ≤ p ≤ 10,000`
