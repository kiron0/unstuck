---
title: Keep only the fastest roads
level: hard
topic: shortest-paths
added: 2027-01-01T18:18:00+06:00
summary: In winter, few roads are kept clear. Every town must stay as near to the station as before.
time: 2
memory: 256
samples: 2
notes:
  - The distances are 2, 3 and 4. Town 3 can be reached with the road of length 3 or over town 2 with 2 + 1. The second way needs only the short road of length 1, because the road to town 2 is kept anyway. Town 4 gets the road of length 1 from town 3. Together this is 2 + 1 + 1 = 4.
  - The distance to town 3 is 5, over town 2. The direct road is longer, so it is of no use.
hints:
  - First find the distance of each town from the station. Which roads can be the last one on a shortest way to a certain town?
  - Each town needs at least one such last road. Is one enough for each town? What do all these roads together look like?
  - The choices for the towns do not disturb each other. So each town can simply take its shortest possible last road.
quiz:
  options: [union-find, trees, greedy]
  tell: >-
    The distances from one place must not change. After a search for the shortest ways, you can look at each road and see if it lies on one of them.
thinking:
  limits: >-
    There are up to 100,000 towns and 200,000 roads. The search with a heap is fast enough, and after it one pass through the roads is all you need.
  slow: >-
    Try all sets of roads, compute all distances for each set, and keep the shortest set that changes nothing.
  pattern: >-
    A shortest way to a town consists of a shortest way to the town before it and one last road. So only the last road must be chosen for each town.
  build: >-
    Run Dijkstra from the station. Then go through all roads in both directions. If the distance of one end plus the length of the road is exactly the distance of the other end, this road can be the last one for the other end. Keep the shortest such road for each town, and add up these lengths.
  corners: >-
    The shortest network that connects all towns is something else and can make ways longer. Several roads can be possible for a town, and the first one you find is not always the shortest. The station itself needs no road. Two towns can be joined by more than one road.
complexity:
  time: O((n + m) log n)
  space: O(n + m)
  why: Dijkstra with a heap needs the most time. The choice of the roads is one pass.
method:
  name: The best last link for each place
  spot:
    - Distances from one start must stay the same
    - As little as possible should be kept
    - All lengths are larger than 0
  steps:
    - Find all distances from the start.
    - Check for each link if it ends a shortest way.
    - Keep the cheapest such link for each place.
    - Add up the chosen links.
  why: >-
    Every town except the station needs a clear road that is the last one on a shortest way to it. Such a road is never the last one for both of its ends, because its length is larger than 0. So different towns need different roads, and the sum cannot be smaller than the sum of the shortest possible last roads. This choice is also enough. From any town, go back along its chosen road. You come to a town that is nearer to the station by exactly the length of this road. Repeat this until you reach the station. The whole way is as long as the distance, so no distance has changed.
ways:
  - name: Try all sets of roads
    time: O(2ᵐ × n³)
    note: Only for very few roads. Good for testing.
  - name: Choose during the search
    time: O((n + m) log n)
    note: When a way of the same length is found, keep the one with the shorter last road. This saves the second pass.
  - name: Distances first, then one pass
    time: O((n + m) log n)
    note: The search stays the usual one, and the choice is easy to check.
tips:
  - After Dijkstra, a road from a to b is on a shortest way if the distance of a plus its length is the distance of b.
  - Keep the two steps apart. First the distances, then the choice. This makes mistakes with equal ways less likely.
  - The distances can be up to 100,000,000,000,000. In many languages, this needs a large number type.
twists:
  - change: The roads must be listed, not only their length.
    then: Note the number of the chosen road for each town.
  - change: Only the sum should be small, and the distances may change.
    then: This is the cheapest network that connects everything. Sort the roads and use union-find.
  - change: You may keep only k roads, and as many towns as possible should keep their distance.
    then: Take the towns in the order of their distance. Each one needs just its own last road, so you reach k towns.
practice:
  name: Paths and Trees
  url: https://codeforces.com/problemset/problem/545/E
bug:
  hints:
    - In the samples, the shortest of the possible roads for a town comes last in the input.
    - Town 3 can be reached with a road of length 1 from town 2 or with a direct road. What happens if the direct road is the last line of the input?
  broken: 'last[to] = length'
  fixed: 'last[to] = Math.min(last[to], length)'
  why: A town can have several possible last roads. The broken line keeps the one that comes last in the input, not the shortest one.
---
There are `n` towns and `m` roads, and each road can be used in both directions. The fire station is in town `s`. From there, every town can be reached.

In winter, the workers keep only some of the roads clear. But the fire engine must not need longer than before. For each town, the shortest way from the station over clear roads must be just as long as the shortest way over all roads.

What is the smallest total length of roads that must be kept clear?

## Input

The first line has `n`, `m` and `s`. Each of the next `m` lines has three numbers `a b w`: a road of length `w` between the towns `a` and `b`.

## Output

Print the smallest total length of the clear roads.

## Limits

- `1 ≤ n ≤ 100,000` and `0 ≤ m ≤ 200,000`
- `1 ≤ w ≤ 1,000,000,000`
- a road never leads from a town to itself
