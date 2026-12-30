---
title: A light at every crossing
level: hard
topic: fenwick-trees
added: 2026-12-31T00:30:00+06:00
summary: Some streets run from west to east, others from south to north. How many crossings do they have?
time: 3
memory: 256
samples: 2
notes:
  - The street from (4, 0) to (4, 6) crosses both streets that run to the east. The street at x = 1 begins above the lower one and only crosses the upper one.
  - The streets do not reach each other.
hints:
  - Take one street that runs to the north, at x = 7. Which streets that run to the east can cross it?
  - Only those that have begun at x = 7 or before and have not ended yet. Imagine a line that moves from west to east over the map. What changes when it moves?
  - Keep the heights of all streets that the line cuts at the moment. When it meets a street to the north, count the heights between its two ends. A Fenwick tree over the heights does each change and each count quickly.
quiz:
  options: [geometry, two-pointers, union-find]
  tell: >-
    A moving line turns the map into a list of events. What is left is adding and removing points and counting them in a range.
thinking:
  limits: >-
    There are up to 100,000 streets. With 50,000 in each direction, there are 2,500,000,000 pairs. You cannot check each pair, and you cannot even count the crossings one by one.
  slow: >-
    For each pair of streets in different directions, check whether each one reaches the other. This is fine for a few thousand streets.
  pattern: >-
    Sorted from west to east, a street to the east is only important between its two ends. During this time, it is just a point at a certain height.
  build: >-
    Create events. A street to the east gives one event at its west end that adds its height, and one at its east end that removes it. A street to the north gives one event that asks for the number of heights between its ends. Sort all events by x. At the same x, first add, then ask, and then remove, because touching counts as a crossing. A Fenwick tree stores how many streets lie at each height.
  corners: >-
    Streets can touch at an end, and this counts. So the order of events at the same x matters. The ends of a street can be given in any order, so sort them first. The number of crossings can be larger than 32 bits allow.
complexity:
  time: O(n log n + n log h)
  space: O(n + h)
  why: Sorting takes n log n steps. Each event needs about log h steps in the tree, where h is the largest height.
method:
  name: Moving line with a counting tree
  spot:
    - Stretches in a plane, in two directions
    - You need the number of meetings, not a list
    - One direction can be sorted
  steps:
    - Turn starts and ends into events.
    - Sort the events along one direction.
    - Add and remove points in a tree.
    - Count a range for each stretch in the other direction.
  why: >-
    A street to the north at position x meets a street to the east exactly if x lies between the ends of this one, and its height lies between the two ends of the first one. When the event at x asks, all streets that began at x or before have been added, and only those that ended before x have been removed. So the tree holds exactly the streets for which the first condition is true. The range count then checks the second condition. Every crossing is counted once, namely when its street to the north asks.
ways:
  - name: Check all pairs
    time: O(n²)
    note: Good for testing.
  - name: Sorted list of heights
    time: O(n²)
    note: Counting is fast by halving, but adding in the middle moves many items. It is often quick in practice.
  - name: Moving line with a Fenwick tree
    time: O(n log n)
    note: All steps are fast, even if there are billions of crossings.
tips:
  - Write down the order of events at the same position before you code. Decide what touching means, and let the sorting follow from this.
  - Multiply the position by 3 and add 0, 1 or 2 for the kind of event. Then one number holds the whole order.
  - If the heights are huge, sort them and use their ranks in the tree.
twists:
  - change: You want the number of crossings on each street.
    then: The events give it for the streets to the north. Swap x and y and do it again for the others.
  - change: The crossings must be listed.
    then: Keep the heights in a sorted set and walk through the range. The time then grows with the number of crossings.
  - change: Streets can run in any direction.
    then: Neighbours along the moving line can change places. Check neighbours for crossings and add these as new events.
practice:
  name: Intersection Points
  url: https://cses.fi/problemset/task/1740
bug:
  hints:
    - In the samples, no street to the east ends at a street to the north.
    - A street runs from (0, 1) to (3, 1), and another one from (3, 0) to (3, 2). In which order do the events at x = 3 come?
  broken: 'events.push([3 * east, remove, south, 0])'
  fixed: 'events.push([3 * east + 2, remove, south, 0])'
  why: With the broken line, a street is removed before the question at the same x is answered. But a street that ends exactly there still touches the other one, and this counts as a crossing.
---
On the map of a new town, there are `n` streets. Each of them is a straight line, either from west to east or from south to north. The town wants to put a traffic light at every crossing.

There is a crossing wherever a street from west to east and a street from south to north have a point in common. This is also true if one of them only touches the other one with its end. Two streets in the same direction never have a point in common.

How many traffic lights are needed?

## Input

The first line has `n`. Each of the next `n` lines has four numbers `x1`, `y1`, `x2` and `y2`, the two ends of a street. Either `x1 = x2` or `y1 = y2`, but not both. The ends can be given in any order.

## Output

Print the number of crossings.

## Limits

- `1 ≤ n ≤ 100,000`
- all numbers for the ends are from `0` to `1,000,000`
