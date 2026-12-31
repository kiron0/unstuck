---
title: Paths for bikes and horses
level: hard
topic: union-find
added: 2027-01-01T02:24:00+06:00
summary: Some paths are for bikes, some for horses and some for both. How many can be closed so that both still get everywhere?
time: 3
memory: 256
samples: 2
notes:
  - The path for both joins 1 and 2. With the bike path from 2 to 3 and the horse path from 1 to 3, both groups reach all huts. The other bike path can be closed.
  - No horse can reach hut 3.
hints:
  - If there were only cyclists, how many paths would you need to keep, and which ones?
  - Now think about both groups. A path for both helps two groups at the same time. Should you look at these paths first or last?
  - Take the shared paths first, and keep each one that joins two parts. Then add bike paths for the cyclists and horse paths for the riders, each in an own union-find that starts with the shared paths.
quiz:
  options: [graphs, greedy, trees]
  tell: >-
    Two groups each need a connected network, and links are added one by one. A union-find tells you at once if a link is useful or closes a circle.
thinking:
  limits: >-
    There are up to 200,000 huts and 200,000 paths. You cannot try which paths to close. Each path should be decided in a few steps, and a decision must never be taken back.
  slow: >-
    Try to close the paths one by one, first the bike and horse paths and then the shared ones. After each try, check the whole park with a search.
  pattern: >-
    A connected network of n huts needs at least n - 1 links. For two groups, this makes 2 × (n - 1) links. A shared path counts for both of them, so each useful shared path saves one path in total. So use as many of them as possible.
  build: >-
    Make two union-finds, one for bikes and one for horses. Go through the shared paths first. If a path joins two parts, join them in both union-finds and keep the path. Then go through the other paths, each in its own union-find, and keep those that join two parts. If one of the groups still has more than one part, print -1. Otherwise print the number of all paths minus the kept ones.
  corners: >-
    With one hut, all paths can be closed, but there are none. After the shared paths, both union-finds are the same, so one check is enough for a shared path. There can be a bike path and a horse path between the same two huts.
complexity:
  time: O(n + m)
  space: O(n + m)
  why: Each path needs at most two joins, and with short ways to the leader, a join takes nearly constant time.
method:
  name: Shared links first
  spot:
    - Two groups with own links and common links
    - Both need a connected network
    - Keep as few links as possible
  steps:
    - Add the common links that join two parts.
    - Copy the state for each group.
    - Add the own links of each group in the same way.
    - Check that each group has only one part.
  why: >-
    Suppose that s shared paths are kept, and they have no circle among them. Then each group needs exactly n - 1 - s own paths to be connected, so the total is 2 × (n - 1) - s. A shared path that closes a circle of shared paths helps nobody. So the total is smallest if s is as large as possible, and adding shared paths one by one, whenever they join two parts, gives the largest possible s, no matter in which order. It is also never harmful. If a group can be connected at all with its own and the shared paths, it can also be completed from any set of shared paths without a circle. This is why no decision has to be taken back.
ways:
  - name: Close and check
    time: O(m × (n + m))
    note: Try to close own paths first, and then the shared ones. Good for testing.
  - name: Count the parts
    time: O(n + m)
    note: With a search, count the parts for shared paths alone, for bikes and for horses. If both groups have one part, the answer follows from these numbers.
  - name: Two union-finds
    time: O(n + m)
    note: It also tells you which paths can be closed.
tips:
  - If something can be used by several groups, decide about it first.
  - Count the parts while you join them. Then you do not need another walk to check if everything is connected.
  - The number of links to keep is easy to compute. This is a good check for your result.
twists:
  - change: Each path costs money, and you want to keep the cheapest set.
    then: The simple order is not right any more, because two cheap own paths can be better than one expensive shared path. This is a much harder task.
  - change: There are three groups, and some paths are open for two of them.
    then: Paths for all three still come first. But the paths for two groups compete with each other, and greedy can fail.
  - change: You want to keep as few paths as possible, but only the cyclists must reach everything.
    then: This is the ordinary task. Keep n - 1 paths, and it does not matter which kind they are.
practice:
  name: Remove Max Number of Edges to Keep Graph Fully Traversable
  url: https://leetcode.com/problems/remove-max-number-of-edges-to-keep-graph-fully-traversable/
bug:
  hints:
    - In the samples, the shared paths come first in the list.
    - There is a bike path, a horse path and then a shared path, all between the same two huts. Which ones do you keep?
  broken: 'const order = [...paths]'
  fixed: 'const order = [...paths].sort((a, b) => b[0] - a[0])'
  why: A shared path can do the work of two paths. If the own paths come first, they are kept, and the shared path looks useless later.
---
In a national park, there are `n` huts and `m` paths. Each path joins two huts and can be used in both directions. There are three kinds of paths.

- Kind `1` is only for bikes.
- Kind `2` is only for horses.
- Kind `3` is for both.

Repairing the paths is expensive, so the park wants to close as many of them as possible. But cyclists must still be able to get from each hut to every other one, and riders must be able to do this too.

How many paths can be closed?

## Input

The first line has `n` and `m`. Each of the next `m` lines has three numbers `t`, `a` and `b`, a path of kind `t` between the huts `a` and `b`.

## Output

Print the largest number of paths that can be closed. If one of the groups cannot reach all huts even with all paths, print `-1`.

## Limits

- `1 ≤ n ≤ 200,000`
- `0 ≤ m ≤ 200,000`
- `a` and `b` are different, and no two lines are the same
