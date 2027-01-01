---
title: Signposts within reach
level: hard
topic: shortest-paths
added: 2027-01-01T09:22:00+06:00
summary: Long paths between huts have many signposts on them. How many can you get to with a limited number of steps?
time: 3
memory: 256
samples: 2
notes:
  - On the path from 1 to 2, you get to all 4 signposts, and with the last step to hut 2. On the path from 1 to 3, you get to 5 signposts. With both huts, this is 11.
  - On the only path, you get to 4 of the 9 signposts. With hut 1, this is 5.
hints:
  - Each signpost could be a point of its own in a large map. Why is this too much? And what do you really need to know about a path?
  - Treat a path with c signposts as one connection of c + 1 steps. Compute the fewest steps to each hut. How many signposts of a path can you get to from one of its ends?
  - From hut a, with d - distance(a) steps left, you get that many signposts far. Do the same from hut b. Add both, but never count more than the c signposts of the path.
quiz:
  options: [graphs, binary-search, union-find]
  tell: >-
    You want to know what can be reached with a limited number of steps, and the connections have different lengths. So find the fewest steps to each crossing first.
thinking:
  limits: >-
    There are up to 200,000 paths with up to 1,000,000 signposts each. So there can be 200,000,000,000 signposts, far too many to visit. But there are only 100,000 huts.
  slow: >-
    Build a map in which each signpost is a point, and search in waves from hut 1.
  pattern: >-
    On a path, nothing can be decided. You walk from one end as far as you can. So a whole path can be handled with a formula, if you know how many steps are left at both ends.
  build: >-
    Use the method of Dijkstra with the length c + 1 for each path, and ignore everything that is farther than d. Count the huts that you reach. For each path, compute the steps left at both ends, where 0 is used for a hut that is out of reach. Add the sum of both, but at most c.
  corners: >-
    You may get to a signpost from both sides, and it still counts only once. If exactly 0 steps are left at a hut, the hut counts, but no signpost behind it does. A path can have no signposts at all. Two huts can be joined by several paths.
complexity:
  time: O((n + m) × log m)
  space: O(n + m)
  why: This is the time for the shortest ways. After that, each path needs one short calculation.
method:
  name: Shortest ways, then a formula for each path
  spot:
    - Very long connections with many points on them
    - Only the ends of the connections are crossings
    - Count what lies within a limit
  steps:
    - Shrink each long connection to one link with its length.
    - Find the shortest way to each crossing.
    - Compute for each connection how far you get from both ends.
    - Do not count the middle twice.
  why: >-
    The shortest way to a hut never turns around on a path, because this would only cost steps. So it uses whole paths, and the method of Dijkstra with the lengths c + 1 finds the right numbers. A signpost on a path between a and b can only be reached through a or through b. From a, signpost number i needs i more steps. So with r steps left at a, exactly the first r signposts are within reach, or all of them if r is larger than c. From b, it is the same from the other side. The two groups begin at opposite ends. If they meet, together they cover the whole path, and the number is c. Otherwise, they do not overlap, and the number is the sum. This is exactly the smaller one of c and the sum.
ways:
  - name: Every signpost is a point
    time: O(number of signposts)
    note: Good for testing with short paths.
  - name: Count during the search
    time: O((n + m) × log m)
    note: When a hut is finished, go along its paths and remember how many signposts were used from this side.
  - name: Formula at the end
    time: O((n + m) × log m)
    note: First all distances, then one loop over the paths. This is easier to check.
tips:
  - Long chains without crossings can almost always be replaced by one link and a formula.
  - Write the "steps left" as the larger one of 0 and d - distance. Then no special case is needed.
  - If something can be counted from two sides, think about the overlap first.
twists:
  - change: You have to be back in hut 1 at the end.
    then: A place counts if its distance is at most half of d, rounded down. So use this smaller limit, and nothing else changes.
  - change: You may start in any of several huts.
    then: Put all of them into the heap at the beginning with the distance 0.
  - change: You want to know the smallest d for which everything is within reach.
    then: The last place to be reached lies in the middle of some path. Use the distances of both ends and the length of the path to find it.
practice:
  name: Reachable Nodes In Subdivided Graph
  url: https://leetcode.com/problems/reachable-nodes-in-subdivided-graph/
bug:
  hints:
    - In the samples, you never get to the same signpost from both sides.
    - Two huts are joined by a path with 3 signposts, and you have 10 steps. How many signposts does the code count?
  broken: 'reached += Math.min(count, left[a]) + Math.min(count, left[b])'
  fixed: 'reached += Math.min(count, left[a] + left[b])'
  why: The broken line looks at each end alone. So it counts the signposts in the middle twice, if you can get to them from both sides.
---
In the mountains, there are `n` huts and `m` paths between them. On each path, there are signposts at equal distances. It takes one step from a hut to the next signpost, from a signpost to the next one, and from the last signpost to the other hut.

So a path with `c` signposts has `c + 1` steps. If there is no signpost on a path, it takes one step from hut to hut.

You start in hut `1` and can take at most `d` steps. You may walk along a path in both directions, and turn around anywhere.

Count all huts and signposts that you could get to, together with hut `1`. Each of them is counted on its own, so you do not have to visit all of them on the same walk.

## Input

The first line has `n`, `m` and `d`. Each of the next `m` lines has three numbers `a`, `b` and `c` for a path between two different huts `a` and `b` with `c` signposts.

## Output

Print the number of huts and signposts within reach.

## Limits

- `1 ≤ n ≤ 100,000`
- `0 ≤ m ≤ 200,000`
- `0 ≤ d ≤ 1,000,000,000`
- each path has from `0` to `1,000,000` signposts
