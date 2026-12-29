---
title: The islands in between
level: hard
topic: graphs
added: 2026-12-29T23:17:00+06:00
summary: Ferries connect some islands. Which island cuts the others off from each other if its harbour closes?
time: 3
memory: 256
samples: 2
notes:
  - Without island 1, nobody can get from island 4 to the islands 2 and 3. All other islands can be closed without harm.
  - The ferries form a circle. If one island is closed, you go around the other way.
hints:
  - You could close each island once and search. This takes too long. What do you learn if you walk through all islands only once and never enter one twice?
  - The walk gives a tree. Take an island M and an island C that you entered from M. When can everything that you found from C on still be reached without M?
  - Only if one of these islands has a ferry to an island that you entered before M. So number the islands in the order of the walk, and find the smallest number that each branch can reach.
quiz:
  options: [heaps, binary-search, tries]
  tell: >-
    Islands and ferries are points and connections, and the question is what still holds together after one point is gone.
thinking:
  limits: >-
    There are 100,000 islands and 200,000 ferries. One search for each island takes about 30 billion steps.
  slow: >-
    Remove each island once, and count how many others you can reach from any of them.
  pattern: >-
    Questions about single weak points in a network are answered by one walk in depth. All ferries that are not part of the walk go back to an island above. So it is enough to know how far up each branch can reach.
  build: >-
    Walk in depth from island 1, and give each island a number when you enter it. For each island, keep the smallest number that its branch can reach with one ferry. When you leave an island C for the island M that you came from, hand this number over to M. If it is not smaller than the number of M, the branch of C needs M. The start is special. It is needed only if the walk has left it in two or more directions.
  corners: >-
    The start has nothing above it, so the rule would always be true there. An island can be found several times, once for each branch, but you print it once. A branch that reaches exactly M, and nothing higher, still needs M. Use your own stack, because the walk can be 100,000 islands deep.
complexity:
  time: O(n + m)
  space: O(n + m)
  why: Each island is entered once, and each ferry is looked at twice.
method:
  name: How far up can a branch reach
  spot:
    - One point is removed, and something falls apart
    - Weak points in a network of roads or cables
    - A search for each point is too slow
  steps:
    - Number the points in the order of a walk in depth.
    - For each branch, find the smallest number that it can reach.
    - A point is needed if one of its branches cannot reach above it.
    - Handle the start of the walk by counting its branches.
  why: >-
    In a walk in depth, no ferry connects two different branches of the same island. If there were one, the walk would have used it, and both would be one branch. So if M is closed, a branch below it has only one chance. It needs a ferry to an island above M. If there is one, the branch is still connected with everything above. If there is none, it is cut off. For the start, there is nothing above, so two branches are always cut off from each other.
ways:
  - name: Close each island and search
    time: O(n × (n + m))
    note: Good for checking.
  - name: One walk in depth
    time: O(n + m)
    note: The usual way, with a stack of your own or with recursion.
  - name: Parts without weak points
    time: O(n + m)
    note: Split the network into such parts. An island that is in two or more parts is needed. This also answers questions about pairs.
tips:
  - For single roads in place of points, the test is almost the same, but with > in place of ≥. Think about why.
  - Draw two circles that share one point. This small picture catches most mistakes.
  - You do not have to skip the ferry back to the island that you came from, because it only reaches M and nothing above.
twists:
  - change: How many islands are cut off from the largest part if this island closes?
    then: Save the size of each branch. The branches that need the island and the rest are the parts.
  - change: Which single ferry is needed?
    then: Compare with > and do not go back over the same ferry.
  - change: Is a certain island needed for the way from A to B?
    then: Build a tree of the parts without weak points, and look at the way between A and B.
practice:
  name: Necessary Cities
  url: https://cses.fi/problemset/task/2077
bug:
  hints:
    - In the samples, only the start of the walk is ever needed.
    - Two circles of ferries share one island. How far up does the second circle reach?
  broken: 'if (high[island] > entered[before]) needed.add(before)'
  fixed: 'if (high[island] >= entered[before]) needed.add(before)'
  why: Each branch can get back to the island itself, at least by the ferry that you took. This does not help when the island is closed, so only a smaller number saves the branch.
---
There are `n` islands and `m` ferries. Each ferry connects two islands and runs in both directions. You can get from each island to every other one, maybe with some changes.

Today, one harbour has to close for repairs. Then no ferry goes to or from this island. For some islands, this is a disaster, because the other islands are no longer all connected with each other.

Which islands are these?

## Input

The first line has `n` and `m`. Each of the next `m` lines has the two islands of a ferry.

## Output

Print the number of such islands. On the second line, print them from small to large. If there is none, print only `0`.

## Limits

- `2 ≤ n ≤ 100,000`
- `1 ≤ m ≤ 200,000`
- a ferry never connects an island with itself, and no two ferries connect the same two islands
