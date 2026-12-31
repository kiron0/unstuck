---
title: Swap for a faster bike
level: medium
topic: shortest-paths
added: 2026-12-31T11:20:00+06:00
summary: At each town you may swap your rental bike for the one that waits there. What is the fastest way to the sea?
time: 2
memory: 256
samples: 2
notes:
  - Ride to town 2 on the slow bike in 2 × 10 = 20 minutes. Swap there, and ride the 7 km in 7 × 2 = 14 minutes.
  - The first bike needs 3 minutes for each of the 7 km. The bike in town 2 comes too late to help.
hints:
  - Is the shortest way in kilometres always the best one? What could make a detour worthwhile?
  - A detour can bring you to a faster bike. So the name of a town is not enough to describe where you stand. What else do you need to know?
  - The bike that you have. Treat each pair of town and bike as a point of its own, and search the fastest way through these points with Dijkstra.
quiz:
  options: [dynamic-programming, graphs, heaps]
  tell: >-
    You want the fastest way in a network with different times. The time for a road depends on something that you carry, so this belongs to the point.
thinking:
  limits: >-
    There are up to 500 towns and 500 different bikes, so there are at most 250,000 pairs. Each pair has only the roads of its town. This gives about 1,000,000 steps with a heap.
  slow: >-
    Go through all pairs of town and bike again and again, and improve their times until nothing changes any more. This works for about 40 towns.
  pattern: >-
    If the price of a step depends on your past, put the important part of the past into the point. Here only the best bike so far counts, because you never have to give it back.
  build: >-
    Start in town 1 with its bike at time 0. Take the pair with the smallest time from the heap. For each road, compute the time with the current bike. In the next town, keep the faster one of your bike and the bike there. If this pair of town and bike has not been reached earlier or as early, store the new time and put it into the heap. The first time that you take town n from the heap, you have the answer.
  corners: >-
    Do not swap for a slower bike, because you keep the better one. A town can be visited twice, once with the slow bike and once with the fast one. A trip back on the same road can be useful. The time can be up to 50,000,000,000, which is too large for 32 bits.
complexity:
  time: O((n + m) × n log n)
  space: O(n²)
  why: There are at most n bikes, and for each of them, the search goes through the whole network at most once.
method:
  name: Dijkstra over place and equipment
  spot:
    - The price of a road depends on what you carry
    - Detours can be worthwhile
    - Few different states for each place
  steps:
    - Find out which part of the past matters.
    - Make a point from place and state.
    - Update the state at each arrival.
    - Stop at the first visit to the goal.
  why: >-
    After you know the town and the best bike so far, nothing else from the past changes the future. So the pairs form an ordinary network. The time for each step in it is fixed and never negative, and this is all that Dijkstra needs. When a pair is taken from the heap, no later pair can lead to it in less time. Keeping the faster bike is always right, because every later ride takes at most as long with it.
ways:
  - name: Improve all pairs again and again
    time: O(n × m × rounds)
    note: No heap. Good for testing.
  - name: Dijkstra over town and bike
    time: O((n + m) × n log n)
    note: One search, and it can stop at the goal.
  - name: Distances first, then the bikes in order
    time: O(n × m log n)
    note: Compute the kilometres from each town to all others. Then go through the towns from the slowest bike to the fastest, and choose where to swap next.
tips:
  - If Dijkstra gives a wrong answer, ask if two arrivals at the same place can have different futures. If yes, the point is missing something.
  - Before you add a state, count the pairs. A place and a number up to 500 is fine, but a place and two such numbers often are not.
  - Sometimes one state beats another one completely. If you reach a town later and with a slower bike than before, you can drop this visit.
twists:
  - change: Each swap costs some minutes.
    then: Then a better bike is not always worth it. Make the swap a step of its own with this time.
  - change: The bike gets slower with each ride.
    then: The number of rides becomes part of the state.
  - change: You want to return to town 1 at the end.
    then: Continue the search in the same way, with a mark in the state that says if you have seen the sea.
practice:
  name: Bicycles
  url: https://codeforces.com/problemset/problem/1915/G
bug:
  hints:
    - In the samples, no slower bike waits in the middle of the best way.
    - You have a fast bike and come to a town with a slow one. Do you have to take it?
  broken: 'const bike = bikes[next]'
  fixed: 'const bike = Math.min(slow, bikes[next])'
  why: The broken line takes the bike of each town, even if it is slower than the one you have. Nobody forces you to swap.
---
There are `n` towns and `m` roads between them. In each town, there is one rental bike. The bike of a town is described by the number of minutes that it takes for one kilometre. So a smaller number is better.

You start in town 1 on the bike that waits there, and you want to reach town `n` at the sea. Whenever you come to a town, you may leave your bike and take the one that waits there. A swap takes no time. You can use each road in both directions and as often as you like.

What is the smallest number of minutes for the trip?

## Input

The first line has `n` and `m`. The second line has the `n` numbers of the bikes, for the towns 1 to `n`. Each of the next `m` lines has three numbers for one road, the two towns and the length in kilometres.

## Output

Print the smallest number of minutes from town 1 to town `n`.

## Limits

- `2 ≤ n ≤ 500`
- `1 ≤ m ≤ 1,000`
- each bike takes from `1` to `1,000` minutes for a kilometre
- each length is from `1` to `100,000`
- you can get from every town to every other town, and no road connects a town with itself
