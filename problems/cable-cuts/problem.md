---
title: Cable cuts
level: hard
topic: union-find
added: 2026-12-28T15:00:00+06:00
summary: Cables between houses fail one after another. After each one, count the separate groups.
time: 2
memory: 256
samples: 2
notes:
  - Losing cable 2 splits off house 1. Losing cable 1 then leaves every house but 3 and 4 alone.
  - The houses are never connected again once the only cable is gone.
hints:
  - Joining two groups is easy, but splitting one is hard. Do you have to follow the order in which the cuts happened?
  - You know all the cuts in advance. Play the day backwards, and every cut becomes a repair.
  - Start with the cables that never fail. Go through the cuts from last to first, note the number of groups, then join the two ends of that cable.
quiz:
  options: [graphs, fenwick-trees, greedy]
  tell: >-
    Groups fall apart over time, and all the cuts are known in advance. Read backwards, groups only merge, and merging is what union-find does.
thinking:
  limits: >-
    200,000 houses, cables and cuts. A new search of the map after every cut would take about 40 billion steps, so each cut must be nearly free.
  slow: >-
    After each cut, walk through the whole map and count the groups. Almost nothing changes between two walks. But a removed cable may or may not split a group, and there is no quick way to tell.
  pattern: >-
    The operation is hard in one direction and easy in the other. All the questions are known before you must answer, so you may choose the order. When removing is hard, look at the film backwards.
  build: >-
    Use union-find. First join the cables that survive. Then take the cuts from last to first. The current number of groups is the answer for that cut, because its cable is still missing. Record it, then put the cable back.
  corners: >-
    Record before you repair, not after. Putting back a cable inside one group must not change the count, so compare the two leaders first. Some houses may have no cable at all, and they are groups too.
complexity:
  time: O((n + m) α(n))
  space: O(n + m)
  why: One union per cable. α grows so slowly that it stays below 5 for any real input.
practice:
  name: Destroying Array
  url: https://codeforces.com/problemset/problem/722/C
  rating: 1600
bug:
  hints:
    - The samples have no cycles. Try three houses connected in a triangle.
    - Does every repaired cable really bring two groups together?
  broken: groups--
  fixed: if (a !== b) groups--
  why: A cable between two houses of the same group joins nothing. Counting it anyway makes the number of groups too small, and it can even become negative.
---
A village has `n` houses and `m` cables. Each cable connects two houses. Houses that are connected, directly or through others, form a group. A house without cables is a group of its own.

During a storm, `q` different cables fail, one after another. After each failure, the village wants to know the number of groups.

## Input

The first line has `n`, `m` and `q`. Each of the next `m` lines has the two houses of one cable. Cables are numbered from `1` in this order. The last line has the `q` numbers of the failing cables, in the order in which they fail.

## Output

Print `q` numbers on one line, the number of groups after each failure.

## Limits

- `2 ≤ n ≤ 200,000`
- `1 ≤ q ≤ m ≤ 200,000`
- The two houses of a cable are different, but two cables can connect the same houses
