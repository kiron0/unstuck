---
title: A bus and then a ferry
level: medium
topic: shortest-paths
added: 2026-12-31T18:23:00+06:00
summary: Your ticket never allows two buses or two ferries in a row. How many rides do you need to each stop?
time: 3
memory: 256
samples: 2
notes:
  - Stop 4 needs a bus to stop 2 and then a ferry. Stop 5 can only be reached by a ferry after another ferry, so you cannot get there.
  - You can start with a ferry too. From stop 2, only another ferry goes on, so stop 3 needs the direct bus.
hints:
  - Without the rule of the ticket, how would you find the number of rides to each stop?
  - You are at a stop. Does it matter how you got there?
  - It does, because the last ride decides what you may take next. So use two places for each stop, one for arriving by bus and one for arriving by ferry. Search in waves over these places. At the start, both are open.
quiz:
  options: [graphs, matching, two-pointers]
  tell: >-
    Fewest rides means a search in waves. The rule about the last ride only makes the places a bit larger, a stop together with the kind of the last ride.
thinking:
  limits: >-
    With up to 100,000 stops and 200,000 lines, you cannot try all trips. A search in waves over 200,000 places uses each line once, which is fine.
  slow: >-
    Try all trips and go back when a ride is not allowed. Since you may visit the same stop again, the number of trips grows without end.
  pattern: >-
    What you may do next depends on the stop and on the last ride, and on nothing else. So this pair is the real place in your search. A stop can be useful a second time if you come by the other kind.
  build: >-
    Give each stop two places, one for each kind of last ride. Put both places of stop 1 into the queue with 0 rides. Take a place from the queue, and look at all lines of the other kind from this stop. Each new place gets one ride more and goes to the end of the queue. The answer for a stop is the smaller number of its two places, or -1 if both were never reached.
  corners: >-
    A trip may pass the same stop twice, once by bus and once by ferry, and this can be needed. A line can lead back to stop 1, which still has the answer 0. Lines go in one direction only.
complexity:
  time: O(n + m)
  space: O(n + m)
  why: There are two places for each stop, and each line is used from one of them, once.
method:
  name: Put the rule into the place
  spot:
    - Fewest steps, but not every step is allowed
    - The rule only looks at the last step
    - The same place can be needed twice
  steps:
    - Ask what decides the allowed next steps.
    - Make a place for each combination.
    - Search in waves over these places.
    - Join the places again for the answer.
  why: >-
    Two trips that end at the same stop with the same kind of last ride can go on in exactly the same ways. So only the shorter one matters, and it is enough to visit each pair once. The search in waves reaches all pairs with 0 rides, then those with 1, and so on, so the first visit of each pair is the shortest one. Every allowed trip is a way through the pairs, and every way through the pairs is an allowed trip. So the smaller number of the two pairs of a stop is the fewest number of rides to it.
ways:
  - name: Wave by wave over all lines
    time: O(n × m)
    note: In each round, go through all lines and see which new pairs can be reached. Good for testing.
  - name: Double the map
    time: O(n + m)
    note: Really build a map with two copies of each stop, where buses lead into one copy and ferries into the other. Then use any ready search.
  - name: Waves over pairs
    time: O(n + m)
    note: The same idea without building anything.
tips:
  - If a normal search gives wrong answers because of a rule, ask what you forgot to remember. Add exactly this to the place.
  - Mark a place as seen when it goes into the queue, not when it comes out. Otherwise it can be in there many times.
  - Numbers like 2 × stop + kind turn a pair into a single place, and then plain lists are enough.
twists:
  - change: The rides take different times.
    then: Use the same pairs with Dijkstra in place of the waves.
  - change: You may take at most three rides of the same kind in a row.
    then: Add how many rides of the last kind there were in a row. This makes six places for each stop.
  - change: The kinds must follow a fixed order, like bus, ferry, train, and then again from the start.
    then: The place is the stop and the number of rides, modulo 3.
practice:
  name: Shortest Path with Alternating Colors
  url: https://leetcode.com/problems/shortest-path-with-alternating-colors/
bug:
  hints:
    - In the samples, it is always enough to visit each stop once.
    - You can reach a stop quickly by bus. From there, only a bus goes on. Is it good to come to this stop again?
  broken: 'if (rides[2 * next] >= 0 || rides[2 * next + 1] >= 0) continue'
  fixed: 'if (rides[2 * next + kind] >= 0) continue'
  why: The broken line closes a stop after the first visit, no matter how you came. But coming later by the other kind can open lines that were not allowed before.
---
On holiday, you buy a special ticket for a region with many islands. It is valid on all buses and ferries, but it has one strange rule. You may never take two buses in a row, and never two ferries in a row.

There are `n` stops and `m` lines. Each line goes from one stop directly to another one, in this direction only, and it is a bus or a ferry.

You start at stop `1`, and your first ride can be of any kind. You may pass the same stop more than once.

For each stop, find the smallest number of rides to get there.

## Input

The first line has `n` and `m`. Each of the next `m` lines has three numbers `a`, `b` and `c`, a line from stop `a` to stop `b`. It is a bus if `c` is `0`, and a ferry if `c` is `1`.

## Output

Print `n` numbers on one line, the smallest number of rides to the stops from `1` to `n`. If a stop cannot be reached, print `-1` for it.

## Limits

- `1 ≤ n ≤ 100,000`
- `1 ≤ m ≤ 200,000`
- `1 ≤ a, b ≤ n`
- `0 ≤ c ≤ 1`
