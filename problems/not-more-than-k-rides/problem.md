---
title: Not more than k rides
level: medium
topic: shortest-paths
added: 2027-01-01T07:22:00+06:00
summary: Find the cheapest trip between two towns if you are willing to take at most k buses.
time: 3
memory: 256
samples: 2
notes:
  - With two rides, 1 to 3 and 3 to 4, you pay 9. The trip 1, 2, 3, 4 costs only 7, but it needs three rides.
  - You would need two rides, but only one is allowed.
hints:
  - The cheapest way to a town is not always the one you need. It may use too many rides. So what do you have to know for each town?
  - You need the best price for each number of rides. If you know the best prices with at most r rides, how do you get those with at most r + 1 rides?
  - Go through all buses once. A bus from a to b offers the price of a with at most r rides, plus its own price. Do this k times, and always read the prices of the round before.
quiz:
  options: [graphs, dynamic-programming, heaps]
  tell: >-
    A cheapest way through a network, but the number of steps is limited. So prices alone are not enough, and you go round by round, one step more each time.
thinking:
  limits: >-
    There are up to 10,000 buses and up to 300 rides. Going through all buses for each number of rides takes 3,000,000 steps, and this is easy. All possible trips would be far too many.
  slow: >-
    Try all trips with at most k rides with a recursion.
  pattern: >-
    The usual method of Dijkstra finishes a town at its lowest price. Here, a more expensive way with fewer rides can be the only one that helps. The rounds solve this, because round r knows only trips with at most r rides.
  build: >-
    Before the first round, the start costs 0, and all other towns are not reachable. In each round, copy the prices. For each bus from a to b, compare the copied price of b with the old price of a plus the price of the bus. After k rounds, print the price of the goal.
  corners: >-
    If you change the prices in place, a single round can use two buses in a row. So always read from the old list. The goal may not be reachable with so few rides, and then the answer is -1. There can be several buses between the same two towns.
complexity:
  time: O(k × (n + m))
  space: O(n)
  why: Each round copies the prices and goes through all buses once.
method:
  name: One more ride in each round
  spot:
    - A cheapest way with a limited number of steps
    - The limit is small
    - The cheapest way without the limit can be too long
  steps:
    - Start with 0 for the start and nothing for the rest.
    - Copy the prices for the next round.
    - Let each connection make an offer from the old prices.
    - Stop after k rounds.
  why: >-
    After r rounds, each price is the best one for all trips with at most r rides. This is true for r = 0, because only the start can be reached. Now take a best trip to town b with at most r + 1 rides. If it has at most r rides, its price was already there, and the copy keeps it. Otherwise, it has a last bus from some town a to b. The part before it reaches a with at most r rides, so it costs at least the old price of a. The bus makes exactly this offer, so the new price of b is not higher than the price of the trip. It is never too low either, because each offer belongs to a real trip. So after k rounds, the price of the goal is right.
ways:
  - name: All trips
    time: O(m^k)
    note: Good for testing small maps.
  - name: Towns with a number of rides
    time: O(k × m × log(k × n))
    note: Make one point for each pair of a town and a number of rides, and use the method of Dijkstra. It is useful if you can stop early.
  - name: Rounds
    time: O(k × (n + m))
    note: The method of Bellman and Ford, stopped after k rounds.
tips:
  - If a second limit is added to a cheapest way, make it a part of the state.
  - Two lists, old and new, are the safest way to work in rounds.
  - You can stop early if a round changes nothing.
twists:
  - change: You must use exactly k rides.
    then: Do not copy the old prices. Start each round with an empty list, so that only trips with one more ride are in it.
  - change: The number of rides can be a gigantic number.
    then: For exactly k rides, double the number of rides again and again with tables of prices between all towns.
  - change: Some buses pay you money.
    then: Nothing changes. The rounds also work with prices below zero, because the number of rides is limited.
practice:
  name: Cheapest Flights Within K Stops
  url: https://leetcode.com/problems/cheapest-flights-within-k-stops/
bug:
  hints:
    - In the samples, no round can use two buses in a row, because of the order in the list.
    - Only one ride is allowed. The list has a bus from 1 to 2 and then one from 2 to 3. What is the price of town 3 after one round?
  broken: 'now[b] = Math.min(now[b], now[a] + price)'
  fixed: 'now[b] = Math.min(now[b], before[a] + price)'
  why: The broken line reads prices that were changed in the same round. So one round can use several buses, and the limit is not kept.
---
You want to travel from town `s` to town `t` by bus. There are `n` towns and `m` buses. Each bus goes from one town to another one in only one direction and has a fixed price.

You do not like to change buses too often. So you take at most `k` buses on your trip.

What is the lowest price for the trip?

## Input

The first line has `n`, `m`, `s`, `t` and `k`. Each of the next `m` lines has three numbers `a`, `b` and `p` for a bus from town `a` to another town `b` with the price `p`.

## Output

Print the lowest price, or `-1` if the trip is not possible with at most `k` buses.

## Limits

- `2 ≤ n ≤ 2,000`
- `1 ≤ m ≤ 10,000`
- `1 ≤ k ≤ 300`
- each price is from `1` to `1,000,000,000`
- `s` and `t` are different
