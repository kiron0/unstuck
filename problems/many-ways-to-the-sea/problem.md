---
title: Many ways to the sea
level: hard
topic: shortest-paths
added: 2026-12-29T10:17:00+06:00
summary: You know the bus lines from your town to the sea. What do the k cheapest trips cost, with detours and circles too?
time: 2
memory: 256
samples: 2
notes:
  - The trip 1, 2, 3, 4 costs 4. The trips 1, 2, 4 and 1, 3, 4 cost 5 each, and both of them count.
  - The direct trip costs 15. Each further trip goes back from town 2 to town 1 once more, which costs 100,007 extra.
hints:
  - Dijkstra finds the cheapest trip to each town. When a town leaves the heap for the first time, you know its best price. What do you know when it leaves the heap for the second time?
  - The second time gives the second cheapest trip to this town, the third time gives the third cheapest, and so on. So do not throw away the later visits.
  - Let each town leave the heap at most k times. For each of these visits, push all lines that leave the town. Each time the last town leaves the heap, print its price.
quiz:
  options: [dynamic-programming, union-find, binary-search]
  tell: >-
    You need cheapest prices in a network with positive prices. The only new thing is that one price for each town is not enough.
thinking:
  limits: >-
    With 20,000 towns, 50,000 lines and k up to 10, each line can be used for 10 different prices. That makes 500,000 entries in the heap, which is no problem.
  slow: >-
    Try all trips and sort their prices. The number of trips doubles with each fork, and with a circle there is no end to them.
  pattern: >-
    Dijkstra takes trips out of the heap in the order of their price. The usual version keeps only the first trip to each town. If you keep the first k, the same order gives the k best trips to each town.
  build: >-
    Put town 1 with price 0 into the heap. Take out the cheapest entry again and again. If its town has already been taken out k times, skip it. If not, count this visit, and push an entry for each line that leaves the town. For the last town, also write down the price. Stop when you have k prices.
  corners: >-
    A trip can go through the last town, leave it and come back later, so the search must also go on from there. Trips with the same price are different trips, and all of them count. If the heap is empty before you have k prices, there are no more trips. If there is no trip at all, print -1.
complexity:
  time: O(k × m log(k × m))
  space: O(k × m)
  why: Each town sends its lines into the heap at most k times, so there are at most k × m entries.
method:
  name: Dijkstra with k visits
  spot:
    - You need the second, third or k-th cheapest way
    - k is small
    - All prices are positive, and a way can use a place more than once
  steps:
    - Count for each place how often it has left the heap.
    - Take out the cheapest entry, and skip it if its place is already full.
    - Push all neighbours, without a check against a best price.
    - Collect the prices at which the goal leaves the heap.
  why: >-
    Prices are positive, so each longer trip costs more than its beginning. That is why the heap gives out all trips in the order of their price. Now look at one of the k cheapest trips to the sea, and at any town on it. If there were k cheaper trips to this town, you could end each of them in the same way, and you would have k cheaper trips to the sea. So the beginning of a good trip is always one of the first k visits, and nothing is lost when later ones are skipped.
ways:
  - name: Try all trips
    time: exponential
    note: Never ends when the network has a circle.
  - name: k best prices for each town, improved in rounds
    time: O(n × m × k)
    note: Like Bellman-Ford with lists. Simple, and good for checking.
  - name: Dijkstra with k visits
    time: O(k × m log(k × m))
    note: The usual way when k is small.
  - name: Eppstein's algorithm
    time: O(m + n log n + k log k)
    note: For a very large k. Hard to write, and rarely needed.
tips:
  - Leave out the usual check against a best price. It throws away exactly the trips that you need here.
  - Do not push into a town that is already full. This keeps the heap smaller.
  - Read the task well. If a trip must not visit a place twice, this is a different and much harder problem.
twists:
  - change: Only the second cheapest price counts, and it must be larger than the cheapest one.
    then: Store two different prices for each town, and update the second one only with a price that lies strictly above the first.
  - change: No trip can visit a town twice.
    then: Use Yen's algorithm. It blocks one line of a known trip after another and searches again.
  - change: k is as large as 1,000,000.
    then: Then k visits for each town are too many. Look up Eppstein's algorithm, which stores the detours of each town in a shared heap.
practice:
  name: Flight Routes
  url: https://cses.fi/problemset/task/1196
bug:
  hints:
    - In the samples, no line leaves the last town.
    - A bus goes from the sea back to a town. Can a trip use it?
  broken: 'if (town === n - 1 && prices.push(price)) continue'
  fixed: 'if (town === n - 1) prices.push(price)'
  why: The broken line stops each trip when it reaches the sea for the first time. But a trip can go on from there and come back to the sea later.
---
There are `n` towns and `m` bus lines. Each line goes from one town to another one in one direction, and has a price. You live in town `1`, and the sea is in town `n`.

A trip is any row of lines, one after another, that starts in town `1` and ends in town `n`. A trip can visit a town more than once and use a line more than once. It can also pass through town `n` and come back to it later. Two trips are different if their rows of lines are different.

What do the `k` cheapest trips cost?

## Input

The first line has `n`, `m` and `k`. Each of the next `m` lines has `a`, `b` and `c`. A bus goes from town `a` to town `b` for the price `c`.

## Output

Print the prices of the `k` cheapest trips on one line, from the lowest to the highest. If there are fewer than `k` trips, print the prices of all trips. If there is no trip at all, print `-1`.

## Limits

- `2 ≤ n ≤ 20,000`
- `1 ≤ m ≤ 50,000`
- `1 ≤ k ≤ 10`
- `1 ≤ c ≤ 100,000`
- `a` and `b` are never the same town, but there can be several lines between two towns
