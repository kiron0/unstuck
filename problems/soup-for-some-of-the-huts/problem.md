---
title: Soup for some of the huts
level: medium
topic: trees
added: 2027-01-01T07:23:00+06:00
summary: Visit some places of a tree, in any order, and stay at the last one. How short can the walk be?
time: 3
memory: 256
samples: 2
notes:
  - Go to hut 3, back to hut 1, and then over hut 2 to hut 5. This is 4 + 4 + 3 + 6 = 17. The path to hut 4 is not needed.
  - There is only one hut, and the soup is already there.
hints:
  - First suppose that you have to come back to hut 1 at the end. Which paths do you use, and how often?
  - You use each path that leads to some hut with soup, once there and once back. All other paths are not needed. How much do you save if you may stay at the last hut?
  - You save the way back from the last hut. So end at the hut with soup that is farthest away. The answer is twice the length of all needed paths, minus the distance of this hut.
quiz:
  options: [graphs, shortest-paths, greedy]
  tell: >-
    There is exactly one way between any two places. So each path has a part behind it, and you only ask if this part holds something you need.
thinking:
  limits: >-
    There are up to 200,000 huts. The number of orders for the visits is gigantic. But one walk from the outside to the inside shows which paths are needed.
  slow: >-
    Try all orders of the huts with soup, and add up the distances between them.
  pattern: >-
    Look at a single path. Behind it lies a whole branch. If nobody there gets soup, you never use the path. Otherwise, you must go in, and you come out again, unless you end there. So each path can be judged alone.
  build: >-
    Make a list of the huts, starting at hut 1, in which each hut stands after the hut it is reached from. On the way, store the distance from hut 1, and find the farthest hut with soup. Then go through the list backwards. If a hut is marked, add the length of the path that leads to it, and mark the hut before it.
  corners: >-
    If only hut 1 gets soup, the answer is 0. The farthest hut counts only if it gets soup. The sum can be up to 400,000,000,000,000. The tree can be a long line, so avoid a deep recursion.
complexity:
  time: O(n)
  space: O(n)
  why: Each path is looked at once in each direction.
method:
  name: Twice the needed paths, minus the last way
  spot:
    - Some places of a tree must be visited
    - The start is fixed, and the end is free
    - The order does not matter
  steps:
    - Mark all places that must be visited.
    - Pass the marks on towards the start.
    - Add up the paths to marked places, and double the sum.
    - Subtract the distance to the farthest place that must be visited.
  why: >-
    Suppose that the walk ends at hut e. Each needed path separates hut 1 from a branch with soup, so the walk uses it at least once. If e is not in this branch, the walk has to come out again, so it uses the path at least twice. The needed paths with e behind them are just the ones between hut 1 and e. So the walk is at least twice the needed length minus the distance of e. This is smallest if e is as far away as possible. A last hut without soup does not help, because you could have stopped earlier. And there is a walk with exactly this length. Visit the branches one after another, and always leave the branch with the farthest hut for the end.
ways:
  - name: Try all orders
    time: O(k! × k)
    note: Good for testing with a few huts.
  - name: Table for two cases
    time: O(n)
    note: For each hut, compute the shortest walk through its branch with and without coming back. This also works, but it needs more care.
  - name: Count the paths
    time: O(n)
    note: One sum and one largest distance.
tips:
  - In a tree, think about each path alone. It splits the tree into two parts.
  - First solve the task with a round trip. Then ask what changes if you do not come back.
  - A list of the places from the root outwards, read backwards, does the work of a recursion.
twists:
  - change: You have to come back to hut 1.
    then: Do not subtract anything. The answer is twice the length of the needed paths.
  - change: You may also choose the start.
    then: Subtract the longest way between two huts with soup. This is the diameter among the marked huts.
  - change: Two people share the work, and both start at hut 1.
    then: If the sum of both walks counts, both can stay at their last hut. Choose the two ends so that the paths to them together are as long as possible.
practice:
  name: Minimum Time to Collect All Apples in a Tree
  url: https://leetcode.com/problems/minimum-time-to-collect-all-apples-in-a-tree/
bug:
  hints:
    - In the samples, the hut that is farthest away gets soup.
    - Add a hut without soup far away from all others. Should the answer change?
  broken: 'farthest = Math.max(farthest, depth[hut])'
  fixed: 'if (soup[hut]) farthest = Math.max(farthest, depth[hut])'
  why: The walk ends at a hut with soup. The broken line also looks at huts that you never visit, and subtracts too much.
---
In a valley, there are `n` huts and `n - 1` paths between them. You can get from each hut to each other one, and there is only one way without turning back.

In hut `1`, you have cooked a big pot of soup. You want to bring some of it to `k` huts, in any order. At the last one, you stay for the evening, so you do not have to go back.

How far do you have to walk at least?

## Input

The first line has `n` and `k`. The second line has `k` different numbers, the huts that get soup. Each of the next `n - 1` lines has three numbers, two huts that are joined by a path and the length of this path.

## Output

Print the length of the shortest walk.

## Limits

- `1 ≤ k ≤ n ≤ 200,000`
- each path has a length from `1` to `1,000,000,000`
