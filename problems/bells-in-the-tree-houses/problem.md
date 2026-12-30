---
title: Bells in the tree houses
level: medium
topic: trees
added: 2026-12-30T05:20:00+06:00
summary: A bell is heard in its own tree house and in all houses one bridge away. How few bells are enough for all?
time: 2
memory: 256
samples: 2
notes:
  - No bell can be heard in two of the houses 4, 5 and 6. So three bells are needed, for example in the houses 1, 2 and 3.
  - One bell in house 2 is heard in the houses 1, 2 and 3. House 4 needs another one.
hints:
  - Look at a house with only one bridge. Somebody must be able to hear a bell there. In which two places can this bell be?
  - It is either in the house itself or in its only neighbour. Which of the two is never worse?
  - The neighbour is, because more houses hear it there. So go from the outside to the inside. If a house hears nothing when its turn comes, put a bell into the next house on the way to the start.
quiz:
  options: [strings, heaps, prefix-sums]
  tell: >-
    The bridges form a network without circles. So there are always houses at the outside for which the best choice is clear.
thinking:
  limits: >-
    There are up to 200,000 houses. To try all sets of houses is hopeless already for 40.
  slow: >-
    Try each set of houses for the bells, and check if everybody hears one.
  pattern: >-
    At the outside of a tree, there is hardly any choice. If you decide there first and always as far inside as possible, nothing is wasted.
  build: >-
    Start at house 1, and list all houses in the order of a search, with the house in front of each one. Go through the list backwards. If the house hears a bell already, do nothing. If not, put a bell into the house in front of it. Note that this house and the one in front of it now hear a bell. For all others next to it, check if the house in front of them has a bell.
  corners: >-
    House 1 has no house in front of it. If it hears nothing at the end, it gets a bell itself. With one house, one bell is needed. A house can hear a bell from the house in front of it or from one behind it, so check both.
complexity:
  time: O(n)
  space: O(n)
  why: The search looks at each bridge twice, and on the way back there are only a few steps for each house.
method:
  name: As far inside as possible
  spot:
    - Each point of a tree must be covered by a near one
    - Use as few covering points as possible
    - All points cost the same
  steps:
    - Order the points from a start to the outside.
    - Go backwards to a point that is not covered.
    - Cover it from as far inside as possible.
    - Note everything that is now covered.
  why: >-
    Take the first house H in this order that hears nothing. Everything behind it is already finished. A bell for H can be in H, in a house behind it, or in the house F in front of it. All houses that hear a bell in H or behind H, and that still need one, are only H itself and perhaps F. Both also hear a bell in F. So in any best plan, you can move this bell to F, and nobody loses anything. So there is always a best plan that agrees with all our choices, and we use no more bells than it does.
ways:
  - name: Try all sets
    time: O(2^n × n)
    note: Good for checking with up to 15 houses.
  - name: As far inside as possible
    time: O(n)
    note: Two marks for each house. The shortest way.
  - name: Three results for each house
    time: O(n)
    note: The fewest bells behind a house if it has a bell, if it hears one from behind, and if it still hears none. This also works if bells have different prices.
tips:
  - First ask what must happen at the outside of a tree. Often one choice there is never worse than all others.
  - A greedy way needs a reason. Try to change any best plan into yours without making it worse.
  - The number of houses divided by three is not a limit. A house with many neighbours can serve all of them.
twists:
  - change: A bell in some houses costs more than in others.
    then: The greedy way fails. Keep three results for each house.
  - change: A bell is heard up to k bridges away.
    then: Keep for each house the distance to the nearest bell and to the farthest house behind it that hears nothing. Put a bell when this distance reaches k.
  - change: The bridges form circles.
    then: Then nobody knows a fast way that always finds the best plan. For small networks, search with bits.
practice:
  name: Binary Tree Cameras
  url: https://leetcode.com/problems/binary-tree-cameras/
bug:
  hints:
    - In the samples, no house has two neighbours at the end of a bridge.
    - Three houses stand in a row, and house 1 is at one end. How many bells do you need?
  broken: 'const place = house'
  fixed: 'const place = front[house] || house'
  why: The broken line puts the bell into the outer house itself. There, it is only heard in two houses, and the ones around the next house need more bells.
---
In a forest, there are `n` tree houses. They are connected by `n - 1` rope bridges, so that you can walk from each house to each other one.

If there is danger, somebody rings a bell. A bell is quite loud. Everybody in the same house hears it, and also everybody in the houses that are exactly one bridge away. In all other houses, you only hear the wind.

You want to put bells into some of the houses, so that in each house, at least one bell is heard. What is the smallest number of bells that you need?

## Input

The first line has `n`. Each of the next `n - 1` lines has the two houses of a bridge.

## Output

Print the smallest number of bells.

## Limits

- `1 ≤ n ≤ 200,000`
