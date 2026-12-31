---
title: Water for the huts
level: hard
topic: bitmask-dp
added: 2026-12-31T13:24:00+06:00
summary: Only a few of the places in the mountains are huts. Join all huts with pipes for the lowest total price.
time: 3
memory: 256
samples: 2
notes:
  - Lay the pipes from 1 to 4, from 4 to 5, from 5 to 2 and from 5 to 3. Place 5 is not a hut, but it is a good place to split the water. The price is 2 + 1 + 3 + 3 = 9.
  - Here every place is a hut, so use the two cheap pipes.
hints:
  - The best network never has a circle, because you could leave out one of its pipes. So it is a tree, and its ends are huts. What happens at a place where it splits?
  - There, it falls apart into smaller trees, and each one supplies some of the huts. There are only a few huts, so you can note a price for each set of huts and each place.
  - Let price(S, v) be the cheapest tree that joins all huts in S and also reaches the place v. Either two trees for two parts of S meet at v, or the tree for S comes to v through one more pipe. Do the first with a loop over the parts, and the second with Dijkstra's method.
quiz:
  options: [union-find, shortest-paths, backtracking]
  tell: >-
    Only a small number of places must be joined, and the others are optional. A plain cheapest network does not know which optional places to use, but sets of the few huts can be listed.
thinking:
  limits: >-
    There are up to 3,000 places, but at most 9 huts. Trying each set of extra places is hopeless. But there are only 256 sets of 8 huts, and all ways to split them into two parts are 3 to the power of 8, which is 6,561.
  slow: >-
    Choose any set of extra places, and find the cheapest network that joins these places and the huts with Kruskal's method. Take the best choice. This works for up to about 12 places.
  pattern: >-
    If you fix the extra places, the task is easy. If you fix nothing, it is too hard. The way out is to build the tree from its ends. All that counts about a part of the tree is which huts it supplies and at which place it can grow further.
  build: >-
    Leave out the last hut, and number the others. For a set with one hut, the price at this hut is 0. For a larger set, try all ways to split it into two parts, and add both prices at the same place. Then let the prices spread along the pipes with Dijkstra's method, starting from all places at once. Go through the sets from small to large. The answer is the price of the full set at the last hut.
  corners: >-
    The answer has to be read at the last hut, since the sets do not contain it. The total can be about 3,000,000,000, which is too large for 32 bits. Each split needs to be tried only once, because the order of the two parts does not matter. With two huts, this is just a shortest path.
complexity:
  time: O(3^k × n + 2^k × m log n)
  space: O(2^k × n)
  why: Here k is the number of huts without the last one. Each hut is in the first part, in the second part or outside, which gives the 3 to the power of k. Each set needs one run of Dijkstra's method.
method:
  name: Trees by hut set and open place (Steiner tree)
  spot:
    - A few points must be joined, and others may help
    - The number of points that must be joined is about 10
    - The network should be as cheap as possible
  steps:
    - Note a price for each set and each place.
    - Join two parts of a set at the same place.
    - Spread the prices along the links.
    - Read the full set at the point left out.
  why: >-
    Take the cheapest tree for a set S that also reaches v, and walk into the tree from v. Stop at the first place where it splits or where there is a hut of S. This may be v itself. At this place, two smaller trees meet, one for each of two parts of S, and both must be cheapest too. They were found before, because their sets are smaller. The way back to v is a shortest path, and Dijkstra's method finds it. The other way round, each price belongs to pipes that really join everything, so no price is too low. If two joined trees share a pipe, it is counted twice, but then a better choice exists and wins.
ways:
  - name: All sets of extra places
    time: O(2^n × m)
    note: One cheapest network for each choice. Good for testing.
  - name: Cheapest network of the huts alone
    time: O(k × m log n)
    note: Take the shortest paths between the huts, and build the cheapest network from them. This is fast, but it can cost up to twice as much as needed.
  - name: Table over hut sets and places
    time: O(3^k × n + 2^k × m log n)
    note: Always right, and fast as long as there are few huts.
tips:
  - Read which number is small in the limits. Here it is the number of huts, so the sets must be made of huts and not of places.
  - Loop over all parts of a set with part = (part - 1) & set. If you stop at the half, each split comes only once.
  - Leaving out one hut and reading the answer there makes the table only half as large, and three times fewer splits are needed.
twists:
  - change: Each place that you use also has its own price.
    then: Add the price when you enter a place, and subtract it once when two trees meet there, because both contain it.
  - change: You need the answer for each place as an extra hut.
    then: Put all huts into the sets. The row for the full set has all the answers at once.
  - change: All places are huts.
    then: Then there is no choice of extra places. Kruskal's method finds the cheapest network right away.
practice:
  name: Last Major City
  url: https://atcoder.jp/contests/abc364/tasks/abc364_g
bug:
  hints:
    - In the samples, the last hut lies on the way between the others anyway.
    - There are two huts, and the pipes between them cost 12. What does the row for the first hut alone look like, and which of its numbers do you need?
  broken: 'return String(Math.min(...table[full]))'
  fixed: 'return String(table[full][huts[k - 1]])'
  why: The sets contain all huts but the last one. The smallest number in the row is the price without the last hut, so this hut may stay dry.
---
High in the mountains, there are `n` places, and `k` of them are huts. The huts want to share one water supply, so all of them have to be joined by pipes.

An engineer found `m` pairs of places where a pipe can be laid, and each pipe has its price. Pipes can meet and split at any place, even if there is no hut. Water can flow in both directions.

Find the cheapest set of pipes that joins all huts. The other places may be part of it, but they do not have to be.

## Input

The first line has `n`, `m` and `k`. The second line has the `k` different places with a hut. Each of the next `m` lines has three numbers `a`, `b` and `p`. A pipe between the places `a` and `b` costs `p`.

## Output

Print the lowest total price. It is always possible to join all huts.

## Limits

- `2 ≤ n ≤ 3,000`
- `1 ≤ m ≤ 10,000`
- `2 ≤ k ≤ 9`, and `k ≤ n`
- `1 ≤ a, b ≤ n`, and `a` and `b` are different
- each price is from `1` to `1,000,000`
