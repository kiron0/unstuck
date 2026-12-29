---
title: Night watch
level: hard
topic: graphs
added: 2026-12-29T08:15:00+06:00
summary: A guard walks through every one-way corridor of a museum exactly once. Find the first such walk in order.
time: 2
memory: 256
samples: 2
notes:
  - From room 1, the guard could go to room 2 first. But no corridor leaves room 2, so the walk would end there and three corridors would be missing.
  - The walk goes around twice. At room 1, it takes the way to room 2 first.
hints:
  - How often does the guard enter a room, and how often leave it? What does this mean for the rooms at the start and at the end?
  - Always take the corridor to the smallest room. This walk can get stuck too early. But it can only get stuck in one special room. Which one?
  - It gets stuck exactly where the whole walk must end. So write rooms down only when no corridor is left there, and go back one step. The rooms that you skip on the way back can still start a round trip that belongs in between.
quiz:
  options: [dynamic-programming, two-pointers, bitmask-dp]
  tell: >-
    Every connection must be used exactly once. That is a walk through a graph, and only the number of ways in and out of each room decides whether it exists.
thinking:
  limits: >-
    With 200,000 corridors, you can sort them and look at each one once. Trying different orders is only possible for a handful.
  slow: >-
    Take the smallest room each time, and when you are stuck too early, take back the last steps and try the next one. With many rooms, you may take back almost everything again and again.
  pattern: >-
    Each visit to a room uses one way in and one way out. So a walk can only get stuck in a room that has more ways in than out, and that is the end of the whole walk. If you get stuck there too early, nothing is wrong. The missing corridors form round trips that can be put in at rooms on the way.
  build: >-
    First count the ways in and out. All rooms must be even, or room 1 has one more way out and exactly one other room has one more way in. Then keep a stack with room 1. If the top room has corridors left, take the one to the smallest room and push it. If not, move the top room to the answer. At the end, turn the answer around.
  corners: >-
    The counts can be right although some corridors cannot be reached from room 1. So check at the end that the walk has m + 1 rooms. Two rooms can have several equal corridors, and each one must be used. A recursive version can go 200,000 levels deep, so use your own stack.
complexity:
  time: O(n + m log m)
  space: O(n + m)
  why: The corridors are sorted once. After that, each one is taken from its list and put on the stack exactly once.
method:
  name: Write down rooms when you are stuck
  spot:
    - Every connection must be used exactly once
    - The places can be visited many times
    - You need the walk itself, and not only whether it exists
  steps:
    - Compare the ways in and out of each place.
    - Walk without a plan, and use up each connection.
    - When you are stuck, write the place down and go back one step.
    - Read the list from the end.
  why: >-
    When a room is written down, all of its corridors are used, and the room written before it comes right after it in the walk. So the list, read backwards, is one connected walk. The first time you are stuck is at the true end. Every later detour starts and ends in the same room, because all counts are even then, so it fits in at this place. And since the smallest room is always taken first, a larger one comes earlier only if the smaller one would lead to the end too soon.
ways:
  - name: Try all orders and take steps back
    time: exponential
    note: Good as a test with up to about 12 corridors.
  - name: Join round trips
    time: O(n + m)
    note: Find one round trip after another and put them together. Right, but with more lists to handle.
  - name: Stack, written down on the way back
    time: O(n + m log m)
    note: The method of Hierholzer. Short, and with sorted corridors it gives the first walk in order.
tips:
  - Places for "every place once" and connections for "every connection once" are very different problems. The second one is easy.
  - Store each list from large to small. Then `pop` gives the smallest room.
  - Always test a graph with two parts that do not touch.
twists:
  - change: The corridors can be used in both directions, but still only once
    then: Now the number of corridors at each room must be even, except at the start and the end. Mark a corridor as used from both sides.
  - change: The guard may start anywhere
    then: Start at the room with one more way out. If all rooms are even, start at the smallest room that has a corridor.
  - change: Find the shortest walk that uses each corridor at least once
    then: Some corridors must be walked twice. Choosing them is a matching or a flow problem.
practice:
  name: Reconstruct Itinerary
  url: https://leetcode.com/problems/reconstruct-itinerary/
bug:
  hints:
    - In the samples, every corridor can be reached from room 1.
    - All counts are right. Does this mean that the walk has seen every corridor?
  broken: 'if (route.length === 1) return -1'
  fixed: 'if (route.length <= m) return -1'
  why: A second group of rooms with its own round trip does not change the counts of the first one. Only the length of the walk shows that some corridors were never used.
---
A museum has `n` rooms and `m` corridors. Each corridor can be used in one direction only. There can be several corridors from one room to the same other room.

In the night, a guard starts in room `1` and wants to walk through every corridor exactly once. Rooms can be visited any number of times, and the walk can end in any room.

Write down the rooms in the order of the walk. If there are several walks, choose the one that comes first in this order: the second room is as small as possible, then the third room is as small as possible, and so on.

## Input

The first line has `n` and `m`. Each of the next `m` lines has two rooms `a` and `b`, for a corridor from `a` to `b`.

## Output

Print one line with the `m + 1` rooms of the walk. If there is no such walk, print `-1`.

## Limits

- `2 ≤ n ≤ 100,000`
- `1 ≤ m ≤ 200,000`
- No corridor leads from a room to itself
