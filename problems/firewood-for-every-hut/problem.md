---
title: Firewood for every hut
level: medium
topic: trees
added: 2026-12-31T17:21:00+06:00
summary: Some huts have too much firewood and others too little. Share it along the paths with as little carrying as possible.
time: 3
memory: 256
samples: 2
notes:
  - Hut 2 gives 3 baskets to hut 1, which is 9 kilometres in total. Hut 4 gives 1 basket to hut 1 through hut 3, which is 3 kilometres.
  - Every hut has exactly what it needs, so nobody carries anything.
hints:
  - Look at a hut at the end of the network, with only one path. How many baskets have to go over this path, and in which direction?
  - Now cut the network at any path. It falls into two parts. If you know what one part has and what it needs, what can you say about this path?
  - The difference between the two has to be carried over the path, either out or in. So start at the outer huts and add up the difference for each branch. The answer is the sum of the length times the size of the difference, over all paths.
quiz:
  options: [network-flow, greedy, shortest-paths]
  tell: >-
    There is only one way between two huts. So each path splits the network into two parts, and one sum for each branch says what has to go over it.
thinking:
  limits: >-
    With up to 200,000 huts, you cannot decide for each basket where it goes. There can be 200,000,000 baskets. One walk over the huts from the outside to the inside is fine.
  slow: >-
    Make a list of all baskets that are too many and a list of all baskets that are missing. Try each way to pair them, and add up the distances. This only works for a few baskets.
  pattern: >-
    Do not ask where each basket goes. Ask what each path has to carry. In a network without rings, this is fixed, because the baskets on one side of the path have no other way to the other side.
  build: >-
    Take hut 1 as the top and put the huts in an order in which each one comes after the hut above it. Give each hut its difference, what it has minus what it needs. Go through the order backwards. Add the length of the path upwards times the size of the difference to the answer, and then add the difference to the hut above.
  corners: >-
    A difference can be negative, and then baskets go down into the branch. This costs the same, so take the size without the sign. The network can be one long line, so do not use a recursion. The answer can have 16 digits.
complexity:
  time: O(n)
  space: O(n)
  why: Finding the order looks at each path twice, and the way back handles each hut once.
method:
  name: What has to cross each link of a tree
  spot:
    - Something is moved around in a tree
    - Only the total distance counts
    - What is there and what is needed match in total
  steps:
    - Give each place its difference.
    - Go from the outer places to the top.
    - Add the size of the difference for each link.
    - Pass the difference on to the place above.
  why: >-
    Cut one path. The branch below it has a certain number of baskets and needs a certain number. At the end, both must be equal, so at least the difference has to cross the path, whatever the plan is. This gives a lower limit for each path, and the sum of these limits is a lower limit for all plans. It can be reached. Start at the outer huts, and let each branch settle everything inside it first. Then only the part that is really too much goes up, or the part that is really missing comes down, and no path is used in both directions. So the sum is exactly the best total.
ways:
  - name: Pair all baskets
    time: O(k!)
    note: Try each way to give k extra baskets to k open places. Good for testing.
  - name: Cheapest flow
    time: O(k × n)
    note: Works for networks with rings too, but it is far too slow here.
  - name: One sum for each branch
    time: O(n)
    note: You never have to know which basket goes where.
tips:
  - In a tree, count for each link and not for each pair. Many sums over long ways become easy like this.
  - Two amounts that must match are best stored as one difference. Then a branch needs only one number.
  - If you store an order from the top to the outside, you can go through it backwards in place of a recursion.
twists:
  - change: The huts are on a ring and not in a tree.
    then: Choose what goes over one path, and then everything else is fixed. The best choice is a middle value of the running differences.
  - change: Each path can carry only a limited number of baskets.
    then: In a tree, nothing can be chosen. Compare the size of each difference with the limit.
  - change: You also have to print a list of moves in an order that works.
    then: First send all baskets that go up, from the outside to the top. After that, send those that go down, from the top to the outside.
practice:
  name: Distribute Coins in Binary Tree
  url: https://leetcode.com/problems/distribute-coins-in-binary-tree/
bug:
  hints:
    - In the samples, no branch below hut 1 has less wood than it needs.
    - Hut 1 has two baskets too many, and hut 2 has two too few. What is the difference of hut 2, and what does it add to the answer?
  broken: 'total += lengths[hut] * extra[hut]'
  fixed: 'total += lengths[hut] * Math.abs(extra[hut])'
  why: A branch that needs wood has a negative difference. Carrying wood into it costs as much as carrying wood out, but the broken line subtracts it.
---
In a valley, there are `n` huts. They are joined by `n - 1` paths, and there is exactly one way from each hut to every other one.

Winter is coming. Each hut has some baskets of firewood, and each hut needs a certain number of them. In total, there is exactly as much wood as needed, but it is not in the right places.

You can carry one basket at a time. Carrying a basket over a path of `d` kilometres counts as `d` kilometres. Walking without a basket does not count.

What is the smallest total number of kilometres until every hut has exactly the number of baskets that it needs?

## Input

The first line has `n`. The second line has `n` numbers, how many baskets each hut has. The third line has `n` numbers, how many baskets each hut needs. Each of the next `n - 1` lines has three numbers `a`, `b` and `d`, a path of `d` kilometres between the huts `a` and `b`.

## Output

Print the smallest total number of kilometres.

## Limits

- `2 ≤ n ≤ 200,000`
- each hut has and needs from `0` to `1,000` baskets
- both lists of baskets have the same sum
- `1 ≤ a, b ≤ n`
- `1 ≤ d ≤ 100`
