---
title: Crates to the market
level: hard
topic: network-flow
added: 2026-12-29T12:17:00+06:00
summary: A farm sends crates of flowers over roads with limits and prices. What does it cost to get all to the market?
time: 2
memory: 256
samples: 2
notes:
  - Two crates go over town 2 and cost 3 each. The third one takes the direct road for 5. Together, that is 11.
  - Only one crate fits on the road to the market.
hints:
  - If there were no limits, all crates would take the cheapest way. Send as many as fit there. What can the next crates do?
  - Sometimes an early crate blocks a road that others need more. So allow later crates to push an earlier one back. For each road, add a way back with room for the crates that are already on it.
  - Whoever takes a crate off a road gets its price back. So the way back costs minus the price. Find the cheapest way again and again, with a method that can handle negative prices.
quiz:
  options: [two-pointers, prefix-sums, bits]
  tell: >-
    Things move through a network from one place to another, and each connection has a limit. The prices only decide which way comes next.
thinking:
  limits: >-
    There are at most 500 towns, 1,000 roads and 100 crates. A search for the cheapest way takes up to 500,000 steps in the worst case, and you need at most 100 of them.
  slow: >-
    Try all ways to spread the crates over the roads. Already 10 roads and 3 crates give a million cases.
  pattern: >-
    This is a flow with prices. Each search finds the cheapest way for the next crates, including changes to earlier decisions. If you always take the cheapest way, the plan for the crates sent so far is the best one at each moment.
  build: >-
    Store each road together with a way back, which has no room at first and costs minus the price. Search the cheapest way from the farm to the market over all roads with room. Use Bellman-Ford with a queue, because prices can be negative. Then push as many crates as fit, but not more than are still left. Take the room from each road on the way, and give it to the way back. Repeat until all crates are sent, or no way is left.
  corners: >-
    If the market cannot take all crates, the answer is -1, even if some of them arrive. Several roads between the same two towns are all useful, so do not keep only the cheapest one. Do not push more crates than you still have.
complexity:
  time: O(k × n × m)
  space: O(n + m)
  why: Each search takes at most n × m steps and sends at least one crate.
method:
  name: The cheapest way, again and again
  spot:
    - Things must get through a network, with limits and prices
    - People must be given to jobs, with a price for each pair
    - A cheap early choice can block a better plan
  steps:
    - Store each connection with a way back that costs minus the price.
    - Find the cheapest way that still has room.
    - Send as much as possible on it, and update the room in both directions.
    - Stop when enough has been sent.
  why: >-
    A plan can be made cheaper without sending more exactly when there is a circle with room whose prices add up to less than zero. At the start, there is no such circle, because all prices are positive. If you always send along a cheapest way, no such circle ever appears. It would mean that there was an even cheaper way before. So after each step, the plan is the cheapest one for this number of crates.
ways:
  - name: Try all amounts on all roads
    time: exponential
    note: Only for checking very small cases.
  - name: Start with any full plan, and remove circles that cost less than zero
    time: depends on the prices
    note: Correct as well, but it can need many rounds.
  - name: The cheapest way with Bellman-Ford
    time: O(k × n × m)
    note: Short code, and fast in practice with a queue.
  - name: The cheapest way with Dijkstra and shifted prices
    time: O(k × m log n)
    note: Each town gets a number that makes all prices positive again. Better for large networks.
tips:
  - Give both directions of a road neighbouring numbers. Then edge ^ 1 is always the other direction.
  - Test the network with four towns in which the first cheap way must be changed later. It finds most mistakes.
  - Dijkstra without shifted prices gives wrong results here, because the ways back have negative prices.
twists:
  - change: Send as many crates as possible, and among these plans take the cheapest.
    then: Do not stop at k. Go on until no way is left.
  - change: A crate brings money at the market, and you can send as many as you like.
    then: Stop as soon as the cheapest way costs more than a crate brings.
  - change: Each worker gets exactly one job, with a price for each pair.
    then: Use a start before all workers and a goal behind all jobs, with a limit of 1 on each connection.
practice:
  name: Parcel Delivery
  url: https://cses.fi/problemset/task/2121
bug:
  hints:
    - In the samples, no crate is ever taken off a road again.
    - A later crate pushes an earlier one off a road. What happens to the price that you have already counted?
  broken: 'prices.push(price, price)'
  fixed: 'prices.push(price, -price)'
  why: In the broken line, it costs money to take a crate off a road. But then nobody uses this road for it anymore, so its price must come back.
---
A flower farm lies in town `1`, and the market is in town `n`. The farm has packed `k` crates, and all of them must get to the market today.

There are `m` roads. Each road goes in one direction from town `a` to town `b`. At most `r` crates can use it today, and each crate pays `c` for it. The crates can take different ways.

What do all crates pay together, if you plan as cheaply as possible?

## Input

The first line has `n`, `m` and `k`. Each of the next `m` lines has `a`, `b`, `r` and `c`.

## Output

Print the lowest total price. If not all crates can get to the market, print `-1`.

## Limits

- `2 ≤ n ≤ 500`
- `1 ≤ m ≤ 1,000`
- `1 ≤ k ≤ 100`
- `1 ≤ r, c ≤ 1,000`
- `a` and `b` are never the same town, but there can be several roads between two towns
