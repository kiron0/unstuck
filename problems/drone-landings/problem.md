---
title: Drone landings
level: medium
topic: geometry
added: 2026-12-29T11:17:00+06:00
summary: You know the coast of an island and where some drones came down. Which of them are on land, and which are in the water?
time: 2
memory: 256
samples: 2
notes:
  - The island is a square. The first drone is inside, the second one is outside, and the third one is exactly on the coast.
  - The island has a bay at the top. The first drone is in the bay, and the second one is on land to the left of it.
hints:
  - Draw the island, and walk from a drone straight to the right until you are far away. How often do you cross the coast?
  - If you cross it an odd number of times, the drone was on land. Each side of the coast can be tested alone. Does it cross the height of the drone, and does it lie to the right?
  - Two sides meet at each corner. If your way goes through a corner, count it once and not twice. So let each side own only one of its two ends, for example the lower one.
quiz:
  options: [dynamic-programming, heaps, hashing]
  tell: >-
    Points and a closed line with straight sides are given. The question is about left, right and between.
thinking:
  limits: >-
    There are at most 1,000 sides and 1,000 drones. So you can test each drone against each side, which makes 1,000,000 simple tests.
  slow: >-
    Fill the island with points and look up each drone. The map is 20,000,000 units wide and high, so there are far too many points.
  pattern: >-
    Far away, you are in the water. Each time you cross the coast, you change between water and land. So only the number of crossings matters, and even only if it is odd or even.
  build: >-
    For each drone, go through all sides. First test if the drone lies on the side. The turn from the side to the drone is zero then, and the drone is between both ends. If so, it is on the coast. Otherwise, check if one end of the side is above the drone and the other one is not. Then use the sign of the turn to see if the side lies to the right. If yes, change between inside and outside.
  corners: >-
    The way to the right can go through a corner, or along a flat side. The rule "one end above, the other one not above" handles both. A corner then belongs to only one of two sides that go on in the same direction, and a flat side is never counted. Use whole numbers only. A division would bring rounding errors.
complexity:
  time: O(n × q)
  space: O(n)
  why: Each drone is tested once against each side.
method:
  name: Count the crossings
  spot:
    - Is a point inside a closed shape?
    - The shape can have bays, so it is not always curved outwards
    - The points on the border need their own answer
  steps:
    - Send a line from the point in one direction.
    - Test first whether the point is on a side.
    - Count the sides that have exactly one end above the line and lie in its direction.
    - An odd number means inside.
  why: >-
    If you move the line up by a tiny bit, it goes through no corner at all, and the point stays on the same side of the coast. The rule "above or not above" counts exactly the sides that this moved line crosses. At each of these crossings, you go from land to water or from water to land. At the far end, there is only water. So the number of crossings is odd exactly when the way began on land.
ways:
  - name: Add up the angles
    time: O(n × q)
    note: Inside, the angles to all corners make a full turn. Needs decimal numbers, so points near the coast can go wrong.
  - name: Count the crossings
    time: O(n × q)
    note: Only whole numbers, and a few lines of code.
  - name: Sort the drones and move a line over the map
    time: O((n + q) log n)
    note: Needed for hundreds of thousands of sides and points.
tips:
  - Always handle the points on the coast first. After that, no test has to think about them.
  - Do not compute where the lines cross. The sign of the turn tells you on which side the drone is, without a division.
  - Draw one test in which the way to the right hits a corner, and one in which it runs along a flat side.
twists:
  - change: The island has no bays, and there are 200,000 drones.
    then: Search with halves between the directions from one corner. Each drone then takes about 18 steps.
  - change: There is a lake with its own coast inside the island.
    then: Count the crossings with both coasts together. The rule of odd and even still holds.
  - change: How many points with whole numbers are on land?
    then: Use Pick's theorem with the area and the number of points on the coast.
practice:
  name: Point in Polygon
  url: https://cses.fi/problemset/task/2192
bug:
  hints:
    - In the samples, no drone has the same height as a corner to its right.
    - The way to the right goes exactly through a corner. How many sides count it?
  broken: 'const crosses = Math.min(y1, y2) <= y && y <= Math.max(y1, y2)'
  fixed: 'const crosses = y1 > y !== y2 > y'
  why: In the broken line, both ends belong to each side. A way through a corner then counts two crossings, and a drone on land seems to be in the water.
---
An island has a coast that is made of `n` straight sides. You know its corners, in the order in which you pass them when you walk along the whole coast. The last corner is joined to the first one again. The coast never crosses or touches itself.

A storm brought down `q` drones. For each one, you know the point where it came down. Is it on land, in the water, or exactly on the coast?

## Input

The first line has `n` and `q`. Each of the next `n` lines has `x` and `y` of a corner. Each of the last `q` lines has `x` and `y` of a drone.

## Output

For each drone, print `Land`, `Water` or `Coast` on its own line.

## Limits

- `3 ≤ n ≤ 1,000`
- `1 ≤ q ≤ 1,000`
- `-10,000,000 ≤ x, y ≤ 10,000,000`
