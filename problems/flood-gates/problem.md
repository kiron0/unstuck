---
title: Flood gates
level: hard
topic: network-flow
added: 2026-12-29T02:18:00+06:00
summary: A lake is about to flood a village. Close canals so that no water gets through, for the lowest price.
time: 2
memory: 256
samples: 2
notes:
  - Close the two canals that lead into the village, for 3 and 5 coins. To close both canals at the lake would cost 9.
  - The water can only reach place 2, and from there it cannot go on. Nothing has to be closed.
hints:
  - Forget the prices for a moment, and let the price of a canal be its width. How much water can reach the village at the same time?
  - All this water must pass the canals that you close. So you can never close the village off for less than this amount. Can you always do it for exactly this amount?
  - Yes. Send water along any way that still has room, and repeat until there is none. But allow later water to push earlier water back, because the first ways can be a bad choice.
quiz:
  options: [shortest-paths, greedy, union-find]
  tell: >-
    Two places must be separated, and each connection has a price for its removal. The cheapest cut is as large as the largest flow, so you can compute the flow in its place.
thinking:
  limits: >-
    200 places and 2,000 canals. There are 2^2000 ways to choose canals, but the small number of places leaves room for a few hundred searches through the whole network.
  slow: >-
    Split the places into a wet side and a dry side, and add up the canals from wet to dry. With 200 places, there are 2^198 ways to split. To close the cheapest canals first does not work either, because one dear canal can replace many cheap ones.
  pattern: >-
    Let each price be the width of a canal. Whatever flows from the lake to the village has to cross every cut, so no flow is larger than any cut. When no more water fits, the places that can still be reached form the wet side, and all canals out of it are full. So this cut costs exactly as much as the flow.
  build: >-
    Search for a way from the lake to the village where each canal still has room. The narrowest canal says how much water fits. Take this amount off the room of each canal on the way, and add it to the room in the opposite direction. This opposite room lets a later search take water back. Repeat until the village cannot be reached.
  corners: >-
    There may be no way at all, and then the answer is `0`. Several canals can join the same two places, and each keeps its own room. Water flows only one way, so the opposite direction starts with no room. The total can reach 2 billion, which is close to the limit of 32 bits.
complexity:
  time: O(n × m²)
  space: O(n + m)
  why: This is the limit for searches in order of distance. In practice a few hundred searches are enough here, and each one looks at 4,000 entries at most.
method:
  name: Fill it up, and allow a way back
  spot:
    - Two places have to be separated for the lowest price
    - Or as much as possible must get from one place to another
    - Every connection has a limit
  steps:
    - For each connection, store its room, and an opposite connection with no room.
    - Search for the shortest way that has room everywhere.
    - Push as much as the narrowest part allows, and add the same amount to the opposite connections.
    - Stop when there is no way left. The sum of all pushes is the answer.
  why: >-
    Look at the places that you can still reach at the end. Each canal that leaves this group is full, or you could go further. No water comes back into the group, or its opposite connection would have room. So all the water crosses this border exactly once and fills it. A cut can never cost less than a flow, so this flow is the largest and this cut is the cheapest.
ways:
  - name: Try every split
    time: O(2^n × m)
    note: Up to about 20 places. Good for testing.
  - name: Any way with room
    time: O(m × answer)
    note: Right, but it can be very slow when prices are high.
  - name: The shortest way with room
    time: O(n × m²)
    note: Known as Edmonds-Karp. Simple, and safe for any prices.
  - name: Many ways in each round
    time: O(n² × m)
    note: Known as Dinic. A bit more code, and much faster for large networks.
tips:
  - Store each connection and its opposite next to each other, at places `2i` and `2i + 1`. Then `edge ^ 1` jumps from one to the other.
  - To find the canals to close, mark all places that the last search reached. Take the canals from marked to unmarked places.
  - A cut problem often hides behind words like separate, block, or choose between two groups.
twists:
  - change: Water can flow through a canal in both directions
    then: Give the opposite connection the same room from the start.
  - change: Close places, not canals
    then: Split each place into an entrance and an exit, and join them with a connection that has the price of the place.
  - change: Give each person one task, and as many people as possible should get one
    then: Add a start before all people and an end behind all tasks, with room `1` everywhere. The largest flow is the largest matching.
practice:
  name: Police Chase
  url: https://cses.fi/problemset/task/1695
bug:
  hints:
    - In the samples, no water ever has to be sent back.
    - After you push water along a way, two values change for each canal. Which one is missing?
  broken: for (const edge of way) room[edge] -= push
  fixed: for (const edge of way) [room[edge], room[edge ^ 1]] = [room[edge] - push, room[edge ^ 1] + push]
  why: The broken line only takes room away. Without the way back, the first choices are final, and a bad first way can block two better ones.
---
A lake lies above a village, and heavy rain is coming. The valley has `n` places. Place `1` is the lake, and place `n` is the village. They are joined by `m` canals, and in each canal the water flows in one direction only.

Every canal has a gate. To close it costs money, and then no water passes any more. All other canals can be full of water.

Find the lowest price to keep the village dry.

## Input

The first line has `n` and `m`. Each of the next `m` lines has `from`, `to` and `price` for one canal. The water flows from the first place to the second.

## Output

Print the lowest total price for closing canals so that no water from the lake can reach the village.

## Limits

- `2 ≤ n ≤ 200`
- `1 ≤ m ≤ 2,000`
- Every price is between `1` and `1,000,000`
- A canal always joins two different places, and several canals can join the same two places
