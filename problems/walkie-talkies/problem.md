---
title: Walkie-talkies
level: easy
topic: matching
added: 2026-12-30T03:20:00+06:00
summary: Each pair of radios connects two neighbours in a mountain village. How many pairs can you hand out?
time: 3
memory: 256
samples: 2
notes:
  - Give one pair to the houses 1 and 2 and one to the houses 3 and 4. House 5 has no free neighbour.
  - All paths end at house 1, but it can only have one radio.
hints:
  - Look for a house for which the decision is easy. Which houses have the fewest choices?
  - A house at the end of a path has only one neighbour. If this neighbour is free, is it ever wrong to pair the two?
  - It is never wrong. So go from the outside to the inside. Look at each house after all houses behind it, and pair it with the house in front of it if both are free.
quiz:
  options: [binary-search, strings, prefix-sums]
  tell: >-
    You make pairs of neighbours, and nobody can be in two pairs. The network has no circles, so there are always places with only one choice.
thinking:
  limits: >-
    There are up to 200,000 houses. A general method for pairs would search for a new way again and again, which can take billions of steps.
  slow: >-
    For each path, try both choices, with a pair of radios and without.
  pattern: >-
    In a network without circles, there is always a house with only one neighbour. Its only possible pair is as good as any other for the rest, so take it.
  build: >-
    Start at house 1, and list all houses in the order of a search. For each house, remember the one in front of it. Then go through this list backwards. If a house and the one in front of it are both free, give them a pair, and mark both. Count the pairs.
  corners: >-
    House 1 has no house in front of it. With one house, the answer is 0. Do not go from the inside to the outside, because then you may use up a house that the outer ones need. Long rows of houses are too deep for recursion in many languages.
complexity:
  time: O(n)
  space: O(n)
  why: Each path is looked at twice in the search, and each house once on the way back.
method:
  name: Pairs from the outside
  spot:
    - As many pairs of neighbours as possible
    - The network is a tree
    - Each point can be in one pair only
  steps:
    - Order all points from a start to the outside.
    - Go through this order backwards.
    - Pair a point with the one in front of it if both are free.
  why: >-
    Look at a house H at the outside, and let F be its only free neighbour. Take any best plan. If H has no radio in it, F must have one, or you could add a pair. Move the pair of F over to H and F. The number of pairs stays the same. So there is always a best plan in which H and F are a pair. After that, both are done, and the rest is the same task again with a smaller village. When you go backwards through the order, everything behind a house is already decided, so each house is at the outside when its turn comes.
ways:
  - name: Try both choices for each path
    time: O(2^n)
    note: Good for checking with up to 20 houses.
  - name: Two results for each house
    time: O(n)
    note: The best number of pairs behind a house, once with a radio in it and once without. This also works if pairs have different values.
  - name: Pairs from the outside
    time: O(n)
    note: One mark for each house. The shortest way.
tips:
  - This greedy choice only works because all pairs count the same. With values, use two results for each house.
  - The same order from the outside also helps in other tasks on trees, for example for placing guards.
  - If everybody has a radio at the end, there is only one such plan in a tree. Can you see why?
twists:
  - change: Each path has a value, and you want the largest sum.
    then: Keep two results for each house, with and without a pair to one of the houses behind it.
  - change: The network has circles.
    then: If it has no circle with an odd length, use the search for chains between two groups. In all other cases, you need a much harder method.
  - change: A house can have up to two radios.
    then: Go from the outside again. Each house keeps a count of free places, and pairs are made while both sides have one.
practice:
  name: Tree Matching
  url: https://cses.fi/problemset/task/1130
bug:
  hints:
    - In the samples, it does not matter where you begin.
    - Four houses stand in a row, and house 1 is the second one. Which pair should come first?
  broken: 'for (const house of order) {'
  fixed: 'for (const house of order.reverse()) {'
  why: The broken line makes pairs from the inside to the outside. It gives a radio to an inner house too early, and then an outer house has no neighbour left.
---
A mountain village has `n` houses. They are connected by `n - 1` paths, so that there is exactly one way from each house to each other one.

The phone line is broken, and you have many pairs of walkie-talkies. The two radios of a pair can only talk to each other, and they are weak. So a pair only helps two houses that have a direct path between them.

No house gets more than one radio. What is the largest number of pairs that you can hand out?

## Input

The first line has `n`. Each of the next `n - 1` lines has the two houses of a path.

## Output

Print the largest number of pairs.

## Limits

- `1 ≤ n ≤ 200,000`
