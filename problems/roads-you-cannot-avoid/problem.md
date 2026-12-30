---
title: Roads you cannot avoid
level: hard
topic: shortest-paths
added: 2026-12-31T04:20:00+06:00
summary: A bus always takes a fastest way to the airport. Which roads does it use every time, sometimes or never?
time: 3
memory: 512
samples: 2
notes:
  - The fastest way takes 6 minutes. From 1 to 4, there are two equally fast ways, but the last road is always the same. The direct road from 1 to 5 is too slow.
  - The two roads are equally fast, so each of them can be left out.
hints:
  - First find out which roads are on any fastest way at all. What do you need to know about both ends of a road for that?
  - Search from place 1 and also from place n. A road from a to b is on a fastest way if the time to a, the length of the road and the time from b to the end add up to the fastest time.
  - Now think of a clock. On a fastest way, the bus is on this road at a fixed time, no matter which fastest way it takes. If another useful road has a time that overlaps with it, the bus could be there at that moment. So a road is used every time exactly if no other useful road overlaps with it.
quiz:
  options: [graphs, network-flow, greedy]
  tell: >-
    The roads have different lengths, and the question is about all fastest ways together. Times from both ends describe all of them at once.
thinking:
  limits: >-
    There are up to 100,000 places and 200,000 roads. Closing each road and searching again would take 200,000 searches. Two searches and one sorting should do.
  slow: >-
    Close one road after another, and search for the fastest way each time. If it gets slower, the road is needed every time. This is fine for a few hundred roads.
  pattern: >-
    All fastest ways take the same total time, and each useful road has a fixed time slot in all of them. At every moment, the bus is on exactly one road. So a moment that belongs to only one road makes this road necessary.
  build: >-
    Run Dijkstra from place 1 and from place n. Collect all useful roads, each with its start time and its end time. Sort them by start time. Go through them and remember the latest end so far. A road is alone if no earlier road ends after its start, and the next road does not start before its end. Alone means always, the other useful roads mean sometimes, and all others mean never.
  corners: >-
    Two roads can join the same two places with the same length. Then neither of them is needed. The roads work in both directions, so check both. A slot that ends exactly when the next one starts does not overlap with it. Compare a new road with the latest end of all earlier ones, and not only with the end of the last one.
complexity:
  time: O((n + m) log n)
  space: O(n + m)
  why: Two searches with a heap and one sorting of at most m roads.
method:
  name: Time slots of all fastest ways
  spot:
    - Which parts are in every best solution
    - All best solutions have the same length
    - A single search shows only one of them
  steps:
    - Search from the start and from the goal.
    - Keep the parts that fit into the best total.
    - Give each part its slot on the way.
    - Find the slots that no other one overlaps.
  why: >-
    If a useful road goes from a to b, the bus reaches a at the earliest possible time, so the slot is the same on each fastest way. Take a road whose slot overlaps with no other one. Every fastest way fills the whole time from 0 to the end with slots of useful roads, without gaps. So the time of this slot can only be filled by this road, and every fastest way uses it. Now take a road whose slot overlaps with the slot of another useful road. This other road lies on some fastest way. At the common moment, the bus on that way is on the other road, so it does not use the first one, because it cannot be on two roads at once. So the first road is not needed every time.
ways:
  - name: Close each road and search again
    time: O(m × (n + m) log n)
    note: Simple and sure. Good for testing.
  - name: Count the fastest ways through each road
    time: O((n + m) log n)
    note: A road is needed if all ways use it. The numbers are huge, so you need remainders, and special tests can fool a fixed one.
  - name: Slots on the clock
    time: O((n + m) log n)
    note: Always right, and no large numbers.
tips:
  - Two searches, one from each end, answer nearly every question about whether something is on a fastest way.
  - If counts get too large, look for a picture without counting. Remainders can be equal by accident or on purpose.
  - Another way is to look for bridges in the network of useful roads. The slots are shorter to write.
twists:
  - change: For each road that is not needed, how much faster must it get to be used every time?
    then: Take the time to a, the road and the time from b. Compare the sum with the fastest time, and the road must get faster by one more than the difference.
  - change: Which places does the bus pass every time?
    then: A place is passed every time if no slot of a useful road covers its time in the middle, and no other useful place has the same time.
  - change: All roads are equally long.
    then: A search in waves is enough. A road is needed if it is the only useful one of its wave.
practice:
  name: President and Roads
  url: https://codeforces.com/problemset/problem/567/E
bug:
  hints:
    - In the samples, no slot lies completely behind another one that started earlier and ends later.
    - One road takes the whole time from 0 to 6. Next to it, three short roads follow each other. What is stored after the first short one?
  broken: 'latest = end'
  fixed: 'latest = Math.max(latest, end)'
  why: The broken line only remembers the end of the last road. A long road that started earlier can still be under way. Then a short road looks alone, although the long one overlaps with it.
---
A city has `n` places and `m` roads. Each road joins two places and can be used in both directions. For each road, you know how many minutes a bus needs for it.

The airport bus goes from place 1 to place `n`, and it always takes a fastest way. If there are several fastest ways, the driver picks any of them.

The city wants to repair the roads. For each road, find out how often the bus uses it.

## Input

The first line has `n` and `m`. Each of the next `m` lines has a road with three numbers `a`, `b` and `t`. The road joins the places `a` and `b`, and the bus needs `t` minutes for it.

Several roads can join the same two places. No road joins a place with itself. The airport can always be reached.

## Output

Print one line for each road, in the order of the input:

- `always` if the road is on every fastest way
- `sometimes` if it is on at least one fastest way, but not on all of them
- `never` if it is on no fastest way

## Limits

- `2 ≤ n ≤ 100,000`
- `1 ≤ m ≤ 200,000`
- `1 ≤ t ≤ 10,000`
