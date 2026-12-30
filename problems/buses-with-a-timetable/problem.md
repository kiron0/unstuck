---
title: Buses with a timetable
level: medium
topic: shortest-paths
added: 2026-12-30T20:30:00+06:00
summary: Each bus line leaves at fixed times, so you may have to wait. When can you be in each town at the earliest?
time: 2
memory: 256
samples: 2
notes:
  - The first bus to town 2 leaves at minute 5 and arrives at minute 8. The line from town 2 to town 3 leaves at 0, 7, 14 and so on, so you wait until 14 and arrive at 16. The direct bus to town 3 leaves at minute 10 and arrives only at 30.
  - The only bus has left town 2 already at minute 3, and you arrive there at minute 4.
hints:
  - Suppose that you know when you are in a town. How do you find the first bus of a line that you can still catch?
  - Can it ever be useful to arrive in a town later? If you are earlier, you can always wait. So only the earliest time for each town matters.
  - The usual way for shortest routes works here. Always take the town with the earliest time that is not finished yet. Its time is final. Then check all lines that leave there.
quiz:
  options: [graphs, dynamic-programming, greedy]
  tell: >-
    You look for the earliest arrival over a network, and the cost of each line depends only on the time when you get there. Being earlier never hurts, so the search by time works.
thinking:
  limits: >-
    There are up to 50,000 towns and 100,000 lines. Searching the whole list of towns for the next one each time makes 2,500,000,000 steps. A heap finds it in about 17 steps.
  slow: >-
    Go through all lines again and again, and lower the arrival times until nothing changes any more. This can take as many rounds as there are towns.
  pattern: >-
    Waiting is always allowed. So a town that you reach first can only be improved from towns that you reached even earlier. This is the reason why towns can be finished one after another in the order of time.
  build: >-
    Keep a heap with towns and the times when you can be there. Start with town 1 at minute 0. Take the earliest entry. If it is older than the best time of the town, skip it. Otherwise, look at each line of this town. Find the first departure at or after the current time, and add the travel time. If this is better than the known time of the next town, store it and put it into the heap.
  corners: >-
    If you arrive exactly when a bus leaves, you can still catch it. A line with the period 0 has only one bus. If it is gone, the line is useless. Some towns cannot be reached at all. A travel time of 0 is possible.
complexity:
  time: O((n + m) log m)
  space: O(n + m)
  why: Each line is checked once, when its town is finished, and it adds at most one entry to the heap.
method:
  name: Earliest arrival with waiting (Dijkstra)
  spot:
    - The fastest way through a network
    - The cost of a link depends on the time of arrival
    - Arriving earlier is never a disadvantage
  steps:
    - Write a function for the first departure at or after a given time.
    - Always take the place with the earliest time.
    - Skip entries that are out of date.
    - Improve the times of all places that you can reach from there.
  why: >-
    If you come to a stop earlier, you can catch every bus that you would catch later, so you never arrive later at the next town. Also, no bus arrives before it leaves. Take the town with the earliest open time t. Any other way to it would pass another open town first, at a time that is not before t. From there, it cannot arrive before t. So t is final. All lines from this town are then used with its best time, and this is the only time that matters.
ways:
  - name: Repeat over all lines
    time: O(n × m)
    note: Short, and good for testing with small networks.
  - name: Search the list for the next town
    time: O(n²)
    note: No heap is needed. It is good if there are lines between almost all towns.
  - name: Heap with the earliest town
    time: O((n + m) log m)
    note: The best way for large networks with few lines for each town.
tips:
  - Test the function for the first departure alone. Try a time before the first bus, exactly at a departure and one minute later.
  - Round up with whole numbers, or with the exact function for it. Mistakes by one departure are hard to see in the final result.
  - Before you use this search for other changing costs, ask whether being early can ever be worse. If it can, the search is wrong.
twists:
  - change: You want to leave town 1 as late as possible and still arrive by minute T.
    then: Search backwards from the goal with the latest departures.
  - change: Each change of the bus takes two more minutes.
    then: Add the two minutes to the arrival time before you look for the next bus, but not at the start.
  - change: You are not allowed to wait for more than ten minutes.
    then: Being early can be worse now. Use pairs of town and minute as places.
practice:
  name: Single Source Shortest Path, Time Table
  url: https://open.kattis.com/problems/shortestpath2
bug:
  hints:
    - In the samples, you never arrive at a stop in the same minute in which a bus leaves.
    - A line leaves at 0, 5 and 10, and you are there at minute 5. Which bus do you take?
  broken: 'return first + (Math.floor((now - first) / period) + 1) * period'
  fixed: 'return first + Math.ceil((now - first) / period) * period'
  why: The broken line always takes the next bus after the last departure. If you arrive exactly at a departure, it misses this bus and waits for a whole period.
---
In a country, there are `n` towns and `m` bus lines. Each line goes from one town to another one, and only in this direction.

You have the timetable of each line. The first bus leaves at minute `f`. After that, there is a bus every `p` minutes, so at `f + p`, `f + 2 × p` and so on without an end. If `p` is 0, there is only the first bus. The ride always takes `d` minutes.

You start in town 1 at minute 0. In each town, you can wait as long as you like. If you arrive in the same minute in which a bus leaves, you can still take it.

What is the earliest minute when you can be in each town?

## Input

The first line has `n` and `m`. Each of the next `m` lines has the five numbers `a`, `b`, `f`, `p` and `d` for a line from town `a` to town `b`.

## Output

Print `n` numbers, the earliest minute for each of the towns 1 to `n`. Print `-1` for a town that you can never reach.

## Limits

- `2 ≤ n ≤ 50,000`
- `1 ≤ m ≤ 100,000`
- `0 ≤ f, p, d ≤ 1,000`
