---
title: The farthest hut from every hut
level: medium
topic: trees
added: 2027-01-01T21:18:00+06:00
summary: Huts are joined by paths without any circle. For each hut, find the distance to the one farthest away.
time: 2
memory: 256
samples: 2
notes:
  - The longest way goes from hut 1 over 2 and 3 to hut 4. Hut 5 hangs at hut 2. From hut 2, the farthest one is hut 4 with two paths. From hut 5, it is also hut 4, with three paths.
  - Both huts are one path apart.
hints:
  - One search from each hut is too slow. Look at some examples. Which huts turn out to be the farthest ones again and again?
  - It is always one of the two ends of a longest way in the whole network. How can you find these two ends?
  - Start at any hut and go to the farthest one. This is one end. From there, go to the farthest hut again. This is the other end. For each hut, only the distances to these two count.
quiz:
  options: [graphs, dynamic-programming, shortest-paths]
  tell: >-
    There is exactly one way between two places. In such a network, the ends of one longest way are the farthest places for everybody.
thinking:
  limits: >-
    There are up to 200,000 huts. One search from each of them takes 40,000,000,000 steps. Three searches are enough.
  slow: >-
    Start a search at every hut, and note the largest distance.
  pattern: >-
    All long ways in a tree cross in the middle. So to go as far as possible, you go to the middle and then on to one end of a longest way.
  build: >-
    Search from hut 1 and take the farthest hut as the first end. Search from there and take the farthest hut as the second end. Then search from the second end as well. For each hut, the answer is the larger one of the distances to the two ends.
  corners: >-
    There can be only one hut, and then the answer is 0. Several huts can be equally far away, and any of them is good as an end. Hut 1 itself is often not an end. The network can be one long line, which is too deep for recursion.
complexity:
  time: O(n)
  space: O(n)
  why: Each of the three searches visits each hut and each path once.
method:
  name: Two ends of a longest way
  spot:
    - There is one way between any two places
    - Each place asks for its farthest place
    - One search for each place is too slow
  steps:
    - Search from any place to find the first end.
    - Search from there to find the second end.
    - Search from the second end too.
    - Take the larger of both distances for each place.
  why: >-
    Let A and B be the ends of a longest way, and let x be any hut. The way from x meets the longest way at some hut p, and let p be nearer to A or in the middle. So B is at least as far from p as A. Suppose some hut y is farther from x than B. Then y is also farther from p than B, or it lies on the side of x, where the way is even longer from B. In both cases, a way from y to A or to B would be longer than the longest way. This cannot be. So B is a farthest hut from x. The same thought shows that the first search ends at an end of a longest way, and so the second search finds the other end.
ways:
  - name: One search for each hut
    time: O(n²)
    note: Good for testing and for some thousands of huts.
  - name: Two best depths for each hut
    time: O(n)
    note: First compute how deep it goes below each hut. Then pass the best way through the parent down again.
  - name: Three searches from the ends
    time: O(n)
    note: Short, and no order of the huts is needed.
tips:
  - In a tree, the farthest place from anywhere is an end of a longest way. Remember this fact, because it solves many questions.
  - The smallest of all answers belongs to the middle of the tree, and the largest one is the length of the longest way.
  - Use one function that returns the distances from a given hut, and call it three times.
twists:
  - change: Each path has its own length.
    then: The same method works, as long as no length is negative. Only the distances are added up differently.
  - change: The number of huts at the farthest distance is asked too.
    then: Use the two best depths for each hut, and keep the number of ways for each depth.
  - change: A new hut is added, and the longest way is needed again.
    then: The new longest way has the old ends, or the new hut and one old end. So only two distances must be checked.
practice:
  name: Tree Distances I
  url: https://cses.fi/problemset/task/1132
bug:
  hints:
    - In the samples, hut 1 is an end of a longest way.
    - Let hut 1 be in the middle of a line. Which two ends does the broken code use? How far does a hut next to one end think it can go?
  broken: 'const first = 1'
  fixed: 'const first = farthest(distancesFrom(1))'
  why: The first end must be found by a search. If hut 1 lies somewhere in the middle, it is not an end, and the answers for some huts become too small.
---
In the mountains, `n` huts are joined by `n - 1` paths. You can get from each hut to every other one, and there is exactly one way to do so without walking back.

For each hut, find out how far away the farthest hut is. The distance is the number of paths on the way.

## Input

The first line has `n`. Each of the next `n - 1` lines has two huts `a b` that are joined by a path.

## Output

Print `n` numbers on one line, the largest distance for each hut.

## Limits

- `1 ≤ n ≤ 200,000`
