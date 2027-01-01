---
title: Wires for the park lamps
level: medium
topic: graphs
added: 2027-01-02T02:10:00+06:00
summary: Lamps stand in a park, and wires run only along the paths. Connect all of them with as little wire as possible.
time: 2
memory: 256
samples: 2
notes:
  - Connect each of the other lamps with the first one. The wires have the lengths 3, 2 and 2.
  - There is only one pair. The wire goes 3 metres to one side and 4 metres up.
hints:
  - Every pair of lamps could get a wire. How many pairs are there? And how many wires do you really need?
  - Begin with one lamp that has power. Which wire would you lay first? Could it be wrong to take the shortest one?
  - Keep for each dark lamp the shortest wire to any lamp with power. Take the lamp with the smallest value, and then update the values. Do you need to store all pairs for this?
quiz:
  options: [shortest-paths, geometry, greedy]
  tell: >-
    All points must be joined with the smallest total, and every pair can be linked. It does not matter how long the way from one point to another one gets.
thinking:
  limits: >-
    There are up to 2,000 lamps and about 2,000,000 pairs. Going through all pairs once or twice is fine. Storing and sorting all of them works too, but it needs a lot of memory.
  slow: >-
    Try all ways to choose n - 1 wires, keep those that connect all lamps, and take the shortest total.
  pattern: >-
    The group of lamps with power grows by one lamp each time. The shortest wire from this group to the outside is always a right choice.
  build: >-
    Give power to the first lamp. For each other lamp, store the distance to it. Repeat n - 1 times. Choose the dark lamp with the smallest stored distance, and add this distance to the total. This lamp has power now, so compare its distance to each dark lamp with the stored one, and keep the smaller one.
  corners: >-
    With one lamp, no wire is needed. Many wires can have the same length, and then any of them is fine. The coordinates can be negative. Store the distance to the nearest lamp with power, not the length of the whole way from the first lamp.
complexity:
  time: O(n²)
  space: O(n)
  why: Each of the n rounds goes through all lamps twice, and only one distance for each lamp is stored.
method:
  name: Grow one group by its shortest link (Prim)
  spot:
    - All points must be connected
    - The total length should be small
    - Almost every pair can be linked
  steps:
    - Begin with any point.
    - Store the shortest link to the group for each point outside.
    - Take the point with the shortest link.
    - Update the stored links with this point.
  why: >-
    Look at the group with power and the shortest wire w from it to the outside. Take any best solution. If it has w, all is well. If not, add w to it. Now there is a circle, because both ends were connected before. This circle leaves the group somewhere else too, over another wire v. Since w is the shortest wire out of the group, v is at least as long. Take v away, and all lamps are still connected, and the total did not grow. So there is a best solution that has w too. This holds for each step, so the wires chosen in the end are a best solution.
ways:
  - name: Sort all pairs and join groups
    time: O(n² × log(n))
    note: This is the method of Kruskal with a union-find. It needs memory for all 2,000,000 pairs.
  - name: Grow one group with an array
    time: O(n²)
    note: The best choice when every pair can be linked. No sorting and no heap.
  - name: Only near neighbours
    time: O(n × log(n))
    note: For distances along paths, each lamp needs only its nearest lamp in eight directions. This is for very many lamps.
tips:
  - For a cheapest network, think of Kruskal when there are few links, and of Prim with an array when all pairs are possible.
  - Do not store all pairs if you can compute a distance when you need it.
  - A cheapest network and the shortest ways from one point are different things. Draw three points in a line to see it.
twists:
  - change: Some lamps are connected already.
    then: Join their groups before you start, or use the length 0 for these wires.
  - change: Each lamp may also get its own battery for a price.
    then: Add one extra point for the battery. Its link to each lamp costs this price.
  - change: The longest single wire should be as short as possible.
    then: The same network is the answer. Print its longest wire.
practice:
  name: Min Cost to Connect All Points
  url: https://leetcode.com/problems/min-cost-to-connect-all-points/
bug:
  hints:
    - In the samples, every lamp gets its wire from the first lamp.
    - Try three lamps in a line, at 0, 5 and 10. How long is the second wire? What does the broken code add for it?
  broken: 'nearest[lamp] = Math.min(nearest[lamp], nearest[next] + distance(next, lamp))'
  fixed: 'nearest[lamp] = Math.min(nearest[lamp], distance(next, lamp))'
  why: Only the new wire costs something. The broken line adds the wire before it too, as if you wanted the shortest way from the first lamp.
---
A park has `n` lamps. The position of each lamp is given by two whole numbers `x` and `y`, in metres. The paths in the park run only in the two directions of a grid, and the wires must follow them. So a wire between two lamps is as long as the difference of their `x` values plus the difference of their `y` values.

Only direct wires from lamp to lamp are possible. Wires may cross or lie next to each other, but they are only connected at lamps.

All lamps must be connected in the end, maybe over other lamps. How many metres of wire are needed at least?

## Input

The first line has `n`. Each of the next `n` lines has `x` and `y` for one lamp.

## Output

Print the smallest total length.

## Limits

- `1 ≤ n ≤ 2,000`
- all coordinates are from `-1,000,000` to `1,000,000`
- no two lamps are at the same place
