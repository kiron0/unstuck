---
title: Rival riders
level: medium
topic: shortest-paths
added: 2026-12-29T03:16:00+06:00
summary: Every rider takes a fastest route, and no two take the same one. Find out how many riders can start.
time: 2
memory: 256
samples: 2
notes:
  - The fastest routes take 6 minutes. They go through village 2, or through village 3, or through both.
  - Two roads lead from the start to the end. They take equally long, but they are different roads.
hints:
  - Forget the counting for a moment. How do you find the fastest time for all villages?
  - A fastest route to a village ends with some road. The part before this road must be a fastest route as well. So how do you get the number of routes from the numbers of the villages before?
  - Keep the best time and the number of routes for each village. A faster way replaces the number, and an equally fast way adds to it.
quiz:
  options: [greedy, union-find, fast-powers]
  tell: >-
    Roads have different lengths, and you need the fastest time from one place. Dijkstra visits the villages in the order of their time, so the number of routes to a village is final before it is used.
thinking:
  limits: >-
    100,000 villages and 200,000 roads. The number of fastest routes can be astronomically large, so you can only count them, not list them. That is why the answer is given as a remainder.
  slow: >-
    First find the fastest time, then walk along every fastest route and count. A few dozen villages with two ways between each pair of neighbours already have billions of routes.
  pattern: >-
    Count for each village, not for each route. All fastest routes to a village come in through a last road. So the number for a village is the sum of the numbers of the villages before it, over all roads that fit exactly.
  build: >-
    Run Dijkstra. Next to the best time, store the number of ways, with one way for the start. When you look along a road and arrive earlier than before, all older ways to this village are too slow, so forget them. When you arrive at exactly the best time, add the ways of the village you come from.
  corners: >-
    A village can enter the heap several times, but its roads may be used only once, with the final time. Several roads between the same villages count as different routes. If the last village cannot be reached, print `-1`. Take the remainder after each addition, and never compare two remainders.
complexity:
  time: O(m log m)
  space: O(n + m)
  why: Each road puts at most one entry into the heap. The counting adds one step for each road.
method:
  name: Carry a number along with the best value
  spot:
    - You search for a best value, and also ask how many ways reach it
    - The ways are too many to list
    - Every best way is built out of shorter best ways
  steps:
    - Give the start one way.
    - Visit the places in the order of their final value.
    - A strictly better value resets the number of ways.
    - An equal value adds the ways of the place before.
  why: >-
    All roads take at least one minute, so every village on a fastest route is finished before the next one. When a village passes its number on, all roads into it from faster villages have been looked at, and the number is complete. Each fastest route has exactly one last road, so it is added exactly once.
ways:
  - name: Follow every fastest route
    time: exponential
    note: Good as a test for small maps.
  - name: Dijkstra first, then count
    time: O(m log m)
    note: Two steps. Sort the villages by time, and add up along all roads that fit.
  - name: Count during Dijkstra
    time: O(m log m)
    note: The same in one pass, with two more lines.
tips:
  - Reset on better, add on equal. These two cases work for every count of best ways.
  - Skip old entries when they come out of the heap. If you use a village twice, all numbers behind it are wrong.
  - The same idea gives the fewest or the most roads on a fastest route. Keep the smallest or largest value in place of the sum.
twists:
  - change: Some roads take zero minutes
    then: The order of the villages is no longer clear, and circles can give endless routes. Count only after you have sorted the villages in an order that fits.
  - change: Which villages lie on every fastest route?
    then: Count from the start and from the end. A village lies on all of them if the product of its two numbers is the total number.
  - change: Two riders may not share a single road
    then: That is a flow problem. Keep only the roads that lie on fastest routes, and give each of them room for one rider.
practice:
  name: Number of Ways to Arrive at Destination
  url: https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/
bug:
  hints:
    - In the samples, no village is ever reached faster than at first. Add a slow road that is seen early.
    - What should happen to the old ways when a faster one appears?
  broken: 'best[to] = arrive'
  fixed: '[best[to], ways[to]] = [arrive, 0]'
  why: The ways that were counted before are too slow now. The broken line keeps them, so slow routes are counted together with the fast ones.
---
A race goes from village `1` to village `n`. The villages are joined by roads, and each road can be used in one direction only. For each road, you know how many minutes it takes.

Every rider wants to take a route with the shortest possible time. But the riders are rivals, and no two of them want to take exactly the same route. Two routes are different if they do not use the same roads in the same order.

Find the shortest time and the largest number of riders.

## Input

The first line has `n` and `m`, the number of villages and roads. Each of the next `m` lines has `from`, `to` and `minutes` for one road.

## Output

Print two numbers: the shortest time, and the number of riders. The second number can be very large, so print its remainder after dividing by `1,000,000,007`. If there is no route at all, print `-1`.

## Limits

- `2 ≤ n ≤ 100,000`
- `1 ≤ m ≤ 200,000`
- Every road takes between `1` and `10,000` minutes and joins two different villages
- There can be several roads between the same villages
