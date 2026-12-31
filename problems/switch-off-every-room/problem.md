---
title: Switch off every room
level: hard
topic: bitmask-dp
added: 2026-12-31T23:24:00+06:00
summary: Visit every room of an old house with as few steps through doors as possible. Start and end where you like.
time: 3
memory: 256
samples: 2
notes:
  - The way 1, 2, 3, 2, 4 goes through a door four times. Room 2 is visited twice.
  - The rooms are in one row, so you walk from one end to the other.
hints:
  - Rooms can be visited more than once. After some steps, what do you need to know to go on from there?
  - You need the room where you are, and the set of rooms in which the light is already off. How many such situations are there for 15 rooms?
  - All steps cost the same, so search in waves over pairs of room and set. The first wave has every room with only itself in the set. The first pair with a full set gives the answer.
quiz:
  options: [graphs, trees, backtracking]
  tell: >-
    There are at most 15 rooms, and each of them has to be visited. This is small enough to use all sets of visited rooms as a part of the situation.
thinking:
  limits: >-
    With 15 rooms, there are 32,768 sets and 491,520 pairs of room and set. Each pair has at most 14 doors. So a search over all pairs takes less than 7,000,000 steps.
  slow: >-
    Compute how far each two rooms are apart. Then try all orders of the rooms and add up the distances. For 15 rooms, there are 1,307,674,368,000 orders.
  pattern: >-
    You may walk in circles as long as the set grows somewhere on the way. But it never helps to be in the same room with the same set for a second time. So each pair is needed only once, and a search in waves finds the fastest way to it.
  build: >-
    Write a set as a number in which each bit stands for a room. Put all pairs of a room and the set with only this room into the first wave, with 0 steps. Take the pairs in order. For each door, go to the next room and add it to the set. If this pair is new, store its steps and append it to the list. When you take a pair with all rooms in the set, print its steps.
  corners: >-
    With one room, no step is needed. The start is free, so all rooms must be in the first wave. The same room with different sets is not the same situation.
complexity:
  time: O(2^n × (n + m))
  space: O(2^n × n)
  why: Each pair of room and set is handled once. For a fixed set, all rooms together have 2 × m doors.
method:
  name: Waves over place and visited set
  spot:
    - At most about 15 places, and all must be visited
    - Places can be used again
    - Each step costs the same
  steps:
    - Write the visited places as bits of a number.
    - Start from every allowed start at the same time.
    - Search in waves over pairs of place and set.
    - Stop at the first full set.
  why: >-
    What you can still do depends only on the room and on the set. How you got there does not matter. So each walk through the house is a way through the pairs, and each way through the pairs is a real walk with the same number of steps. All steps cost 1, so the waves reach each pair for the first time with the smallest number of steps. If all starts are in the first wave, it is the smallest number over all starts too. The first pair with a full set is therefore a shortest walk through all rooms. There is always one, because every room can be reached from every other one.
ways:
  - name: All orders
    time: O(n! × n)
    note: Use the distances between the rooms. Good for testing with up to 7 rooms.
  - name: Distances first, then sets
    time: O(2^n × n²)
    note: The cheapest way for each set and last room, with distances between all rooms. This also works if the doors have different costs.
  - name: Waves over pairs
    time: O(2^n × (n + m))
    note: No table of distances is needed, because walking through old rooms happens by itself.
tips:
  - If you may start anywhere, put all starts into the first wave. One search is enough then.
  - A limit of 12 to 20 is a strong sign for sets as numbers.
  - Encode a pair as set × n + room. Then the table of steps is one flat list.
twists:
  - change: You have to come back to the room where you started.
    then: The start belongs to the situation now. Because the walk is a circle, you can fix room 1 as the start, and end there with a full set.
  - change: Each door takes a different time.
    then: Use Dijkstra over the same pairs, or compute all distances first and fill a table over sets.
  - change: The house has no circles, but 200,000 rooms.
    then: Each door is used twice, except the ones on the longest way, which are used once. So the answer is 2 × (n - 1) minus the length of the longest way.
practice:
  name: Shortest Path Visiting All Nodes
  url: https://leetcode.com/problems/shortest-path-visiting-all-nodes/
bug:
  hints:
    - In the samples, room 1 is a perfect place to start.
    - Room 1 is in the middle, with room 2 on one side and room 3 on the other. Where would you start?
  broken: 'const queue = [n]'
  fixed: 'const queue = Array.from({ length: n }, (_, room) => 2 ** room * n + room)'
  why: The broken line puts only room 1 into the first wave. If a better walk starts in another room, it is never found.
---
You are the last person in an old house with `n` rooms and `m` doors. Each door joins two rooms. In every room, the light is still on, and you have to go into the room to switch it off.

You may start in any room, because the house has many entrances. And you may leave from any room too. You can go through each room and each door as often as you like. Every room can be reached from every other one.

How often do you have to go through a door until all lights are off?

## Input

The first line has `n` and `m`. Each of the next `m` lines has two rooms that are joined by a door. No two doors join the same two rooms.

## Output

Print the smallest number of times that you have to go through a door.

## Limits

- `1 ≤ n ≤ 15`
- `n - 1 ≤ m ≤ n × (n - 1) / 2`
