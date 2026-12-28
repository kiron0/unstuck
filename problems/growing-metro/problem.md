---
title: Growing metro
level: hard
topic: shortest-paths
added: 2026-12-28T22:30:00+06:00
summary: A city opens its metro stations one after another. After each opening, find the longest trip in the network.
time: 2
memory: 256
samples: 2
notes:
  - Stations 1 and 2 are 20 minutes apart at first. Once station 3 is open, trains can go over it, and the trip takes 5 + 4 minutes.
  - Station 1 opens second, but the only way from there to station 3 leads through station 2, which is still closed.
hints:
  - After a new station has opened, which trips can become faster? What do all of these trips have in common?
  - A faster trip must pass the new station. It has a first part that ends there and a second part that begins there. Do you know the length of both parts already?
  - Keep the best time for each pair of stations, also for those that are still closed. When a station opens, try it as a stop for every pair. Then look for the longest time between two open stations.
quiz:
  options: [graphs, dynamic-programming, union-find]
  tell: >-
    You need the shortest ways between all pairs, and there are only a few hundred places. The set of allowed stops grows by one station at a time. That is exactly how the method of Floyd and Warshall works.
thinking:
  limits: >-
    250 stations give 62,500 pairs. All pairs times all stations are 15.6 million steps, which is fine. The small limit says that you may look at every pair after each opening.
  slow: >-
    After each opening, run a new search from every open station. That is right, but one more station changes only some of the times, and you compute all of them again.
  pattern: >-
    Look at what is new. A trip that gets faster has to pass the station that has just opened. It splits there into two trips, and neither of them passes the new station again. So both are already known. One comparison for each pair is enough.
  build: >-
    Number the stations in the order in which they open. Start with the direct lines. When station `k` opens, compare the time from `a` to `b` with the time from `a` to `k` plus the time from `k` to `b`, for all pairs. Then take the longest time among the open ones.
  corners: >-
    Update the pairs with closed stations too, because they need the right times when they open. A closed station can be the end of a known way, but never a stop in the middle. Several lines can connect the same two stations, so keep the fastest. With only one open station, the longest trip takes `0` minutes.
complexity:
  time: O(n³)
  space: O(n²)
  why: Each opening looks at all pairs once.
method:
  name: Let the stops grow
  spot:
    - You need the shortest way between all pairs
    - There are only a few hundred places
    - Places become usable one after another, or you may choose such an order
  steps:
    - Make a table with the direct ways. The way from a place to itself is `0`, and everything unknown is infinite.
    - Allow one more place as a stop.
    - For each pair, compare the old way with the way over this place.
    - Repeat until all places are allowed.
  why: >-
    After `k` rounds, the table holds the shortest ways that stop only at the first `k` places. In the next round, a shortest way either avoids the new place, and then the old value is right. Or it passes the new place once. Then both parts stop only at older places, and their values are in the table. So the smaller of the two is always right.
ways:
  - name: A search from each open station after each opening
    time: O(n² × m log n)
    note: Up to about 50 stations.
  - name: Let the stops grow
    time: O(n³)
    note: Up to about 500 stations, with three short loops.
  - name: Dijkstra from each station
    time: O(n × m log n)
    note: Better when all stations are open from the start and there are few lines.
tips:
  - The new stop belongs in the outer loop. With another order, the table holds wrong values, and small tests may not show it.
  - You can update the table in place. The row and the column of the new stop do not change in their own round.
  - Use a true infinity, or a number that is safe to add to itself.
twists:
  - change: Stations close one after another
    then: Read the days backwards, so that they open.
  - change: You must name the stations on the way
    then: Store for each pair the last stop that improved it, and put the way together from both parts.
  - change: You only ask whether a way exists
    then: Store yes or no as bits, and combine whole rows at once.
practice:
  name: Greg and Graph
  url: https://codeforces.com/problemset/problem/295/B
bug:
  hints:
    - In the samples, no way needs two stops in a row. Try a chain of four stations where the middle ones open first.
    - A station is still closed. Do its times matter already?
  broken: for (let a = 0; a <= stop; a++) {
  fixed: for (let a = 0; a < n; a++) {
  why: The broken line only updates the rows of open stations. A station that opens later then starts with old values, and no later round repairs them.
---
A city builds a metro with `n` stations and `m` lines. Each line connects two stations directly, runs in both directions and takes `t` minutes.

The stations open one after another. A train can start, stop or pass only at stations that are open. Changing trains takes no time.

After each opening, the city looks at all pairs of open stations and at the fastest trip between them. How long does the slowest of these trips take?

## Input

The first line has `n` and `m`. The second line has the stations in the order in which they open. Each of the next `m` lines has `a`, `b` and `t` for one line.

## Output

Print `n` numbers on one line. After each opening, print the longest of the fastest trips in minutes, or `-1` if some open station cannot be reached from another open one.

## Limits

- `2 ≤ n ≤ 250`
- `1 ≤ m ≤ 30,000`
- `1 ≤ t ≤ 1,000,000`
- A line always connects two different stations
