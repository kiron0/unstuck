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
method:
  name: Play the film backwards
  spot:
    - Things are only removed, never added
    - All removals are known before you have to answer
    - Adding would be easy, and removing is hard
  steps:
    - Build the final state, with everything that survives.
    - Go through the removals from last to first.
    - Note the answer for this moment, then put the removed item back.
    - Print the answers in the original order.
  why: >-
    The state after removal `i` is the same whether you get there by removing or by adding. Union-find only ever merges, and read backwards, merging is all that happens. Two groups become one exactly when the leaders differ, so the count drops only then.
ways:
  - name: Search the whole map after each cut
    time: O(q × (n + m))
    note: Easy to trust, and good for testing.
  - name: Union-find, read backwards
    time: O((n + m) α(n))
    note: Nearly one step for each cable.
  - name: Keep the cuts in time order and undo merges
    time: O(m log m × log n)
    note: Needed only when cables also come back.
tips:
  - Mark all failing cables in a set first. Then the start state is one simple loop.
  - Store the ends of the cables by number. You need them again when a cable comes back.
  - Shorten the path in every search for a leader. Without it, a long chain makes each search slow.
twists:
  - change: You need the size of the largest group
    then: Keep a size at each leader and update the maximum when two groups merge. Backwards, it only grows.
  - change: Cables fail and get repaired in turn
    then: One direction is not enough. Give each cable the time spans in which it works, and use a union-find that can undo its last merges.
  - change: The next cut depends on your last answer
    then: You no longer know the cuts in advance, so this method is out.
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
