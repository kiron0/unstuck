---
title: One more road
level: hard
topic: graphs
added: 2026-12-31T16:24:00+06:00
summary: Some roads are the only way to somewhere. Build one new road so that as few of them as possible stay like this.
time: 3
memory: 256
samples: 2
notes:
  - The roads 3 to 4, 4 to 5 and 4 to 6 are weak. A new road from 1 to 5 makes a ring with the first two, so only the road from 4 to 6 stays weak.
  - There is a second way around for each road already.
hints:
  - When is a road not weak? Think of rings.
  - A road is safe exactly if it is part of a ring. If you build a road between two villages, which weak roads become part of a ring?
  - Exactly those on the way between the two villages. So shrink each part that is held together by safe roads to a single point. A tree is left, and all its links are weak roads. Now you want the longest way in this tree.
quiz:
  options: [union-find, shortest-paths, network-flow]
  tell: >-
    Single links that hold the network together are found by one walk in depth. After shrinking the safe parts, only a tree is left, and trees have easy answers.
thinking:
  limits: >-
    There are up to 100,000 villages and 200,000 roads. Closing each road and checking the network takes about 60,000,000,000 steps, and trying each pair of villages for the new road makes it much worse. One or two walks over the network are fine.
  slow: >-
    For each pair of villages, add the new road. Then close each road once and check if all villages can still be reached. This works for about 10 villages.
  pattern: >-
    Weak roads never lie on rings, so between two villages, every way uses the same weak roads. The network behaves like a tree in which only the weak roads count. A new road closes a ring over the way between its ends, so you look for the way with the most weak roads.
  build: >-
    Walk through the network in depth and number the villages in the order of arrival. For each village, find the lowest number that its branch can reach with one more road outside the walk. If this is the village itself, the road to it from above is weak. Then use the tree of the walk directly. Give each weak road the length 1 and each other road the length 0. From below, keep the deepest way for each village, and join the two best ones. The largest sum is the longest way.
  corners: >-
    Two villages can be joined by two roads, and then both are safe. So when you skip the road back to where you came from, compare the number of the road and not the village. If there are no weak roads, both numbers are 0. The network can be one long line, so the walk must not be a recursion.
complexity:
  time: O(n + m)
  space: O(n + m)
  why: The walk looks at each road twice, and the way back through the order of arrival does the same again.
method:
  name: Shrink the safe parts, then find the longest way
  spot:
    - Links whose loss cuts the network
    - One new link may be added
    - Everything on a ring is safe
  steps:
    - Find all weak links with one walk in depth.
    - Give weak links the length 1 and others 0.
    - Find the longest way in the tree of the walk.
    - Subtract it from the number of weak links.
  why: >-
    If a road is on a ring, you can go around when it is closed. If it is not weak, there is another way between its ends, and together they form a ring. So safe means on a ring. A new road between a and b puts exactly those old roads on new rings that lie on some way from a to b. A weak road is on such a way only if it separates a from b, and then it is on every way from a to b. So the number of roads that become safe is the number of weak roads on any single way from a to b, also on the way in the tree of the walk. All weak roads are in this tree, because the walk has no other choice than to use them. So the longest way in the tree, counted in weak roads, gives the best new road.
ways:
  - name: Try all new roads and close all roads
    time: O(n² × m²)
    note: Follows the story. Good for testing.
  - name: Build the shrunk tree
    time: O(n + m)
    note: Give each safe part a number, make a new tree of the weak roads, and find its longest way with two searches. Easy to follow, but more code.
  - name: Lengths 0 and 1 in the tree of the walk
    time: O(n + m)
    note: The same result without a second network.
tips:
  - A walk in depth has no roads between different branches. Each road outside the walk leads from a village to one above it. That is why the lowest number is enough.
  - If you store the order of arrival, you can go through it backwards, and all branches are done before their upper village. No recursion is needed.
  - Shrinking parts that behave alike is a strong idea. Often you do not have to build the smaller network, and lengths of 0 do the same.
twists:
  - change: You can build as many roads as you like, and no weak road may be left.
    then: Count the ends of the shrunk tree. Half of them, rounded up, is the smallest number of new roads.
  - change: The two ends of the new road are given in many questions.
    then: Prepare the shrunk tree for lowest common ancestors. The answer is the length of the way between the two points.
  - change: Villages can be closed, and not roads.
    then: Then you need the points whose removal splits the network, and a tree of the parts between them.
practice:
  name: We Need More Bosses
  url: https://codeforces.com/problemset/problem/1000/E
bug:
  hints:
    - In the samples, no two villages are joined by two roads.
    - There are two villages and two roads between them. Is one of these roads weak?
  broken: 'if (next === above[village]) continue'
  fixed: 'if (road === by[village]) continue'
  why: The broken line skips every road to the upper village, and not only the one that was used. So it does not see that a second road between the two villages makes both safe.
---
In the mountains, `n` villages are joined by `m` roads, and you can get from each village to every other one.

In winter, roads are sometimes closed by snow. A road is weak if closing just this one road cuts some villages off from the others.

There is money for one new road. It can join any two villages, even two that have a road between them already. It should be placed so that as few of the old roads as possible are weak after that.

## Input

The first line has `n` and `m`. Each of the next `m` lines has two villages `a` and `b` that are joined by a road. Two villages can be joined by more than one road.

## Output

Print two numbers on one line, the number of weak roads now and the smallest possible number of weak roads after the new one is built.

## Limits

- `2 ≤ n ≤ 100,000`
- `1 ≤ m ≤ 200,000`
- `1 ≤ a, b ≤ n`, and `a` and `b` are different
