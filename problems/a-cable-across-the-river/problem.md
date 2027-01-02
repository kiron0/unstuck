---
title: A cable across the river
level: hard
topic: bitmask-dp
added: 2027-01-02T13:12:00+06:00
summary: Every house needs a cable to some house on the other side. What is the cheapest set of cables?
time: 1
memory: 256
samples: 2
notes:
  - Cables from left house 1 to right house 2 and from left house 2 to right house 1 cost 3 + 2 = 5. Every house has one.
  - Both left houses are linked with the only right house, which costs 4 + 7.
hints:
  - Look only at the left side first. How many cables does a left house need, if the right side does not matter?
  - Suppose each left house has chosen one cable. Some right houses may still have none. What is the cheapest thing that you can do for each of them?
  - So for the left houses, you only have to remember which right houses have a cable already. How many different answers are there?
quiz:
  options: [matching, greedy, backtracking]
  tell: >-
    One side has at most 10 houses, so there are only 1,024 sets of houses with a cable. What happened before is not important.
thinking:
  limits: >-
    With 50 left and 10 right houses, there are 500 possible cables. So nobody can try all sets of cables. But a set of right houses is one of only 1,024.
  slow: >-
    Try every set of cables, check that each house has one, and take the cheapest set.
  pattern: >-
    One side is small. So go through the large side house by house, and keep the set of houses on the small side that have a cable.
  build: >-
    Keep the lowest price for each set of right houses. At the beginning, the empty set costs 0. For each left house, try a cable to each right house, and add this house to the set. In the end, some right houses may not be in the set. Each of them takes its cheapest cable to any left house. Add these prices, and take the lowest total over all sets.
  corners: >-
    A house can have more than one cable. So there can be fewer left houses than right ones. Several left houses can share one right house. Do not forget the right houses without a cable at the end.
complexity:
  time: O(l × 2ʳ × r)
  space: O(2ʳ)
  why: For each of the l left houses, each set is joined with each of the r right houses.
method:
  name: Sets of the small side
  spot:
    - Two sides, and one of them is tiny
    - Every item needs at least one link
    - Only the covered items matter
  steps:
    - Keep the best price for each set.
    - Go through the large side item by item.
    - Each item takes one link.
    - Fix the rest with the cheapest links.
  why: >-
    Take a cheapest set of cables. For each left house, mark one of its cables. If a cable is not marked, its left house does not need it, so it is there only for its right house. Then this right house has no marked cable, because otherwise you could remove the cable and save money. For such a right house, one cable is enough, and the cheapest one is best, no matter which left house it goes to. So every cheapest set has the form that the method tries, one cable for each left house and then the cheapest cable for each right house that is left. The price of the second part depends only on the set of right houses with a cable. So for each set, only the cheapest first part is needed.
ways:
  - name: All sets of cables
    time: O(2ˡʳ)
    note: For up to about 12 possible cables. Good for testing.
  - name: Sets of the small side
    time: O(l × 2ʳ × r)
    note: At most 512,000 steps.
  - name: Cheapest pairs
    time: O((l + r)³)
    note: Start with the cheapest cable for each house. One shared cable replaces two of them, so look for the pairs that save the most. This works for two large sides too.
tips:
  - If one side has at most about 15 items, keep sets of this side.
  - Every item needs at least one link often means that one link for each item and some repairs are enough.
  - Use the same array for the whole walk only if each step builds a new one from the old one.
twists:
  - change: Each right house can have at most one cable.
    then: Then each left house can only choose right houses that are not in the set yet. This is the usual question for cheapest pairs.
  - change: Left houses do not need a cable, only the right ones do.
    then: Each right house takes its cheapest cable. No sets are needed.
  - change: All houses together should be one connected network.
    then: This is a different question. Build a cheapest network with union-find.
practice:
  name: Minimum Cost to Connect Two Groups of Points
  url: https://leetcode.com/problems/minimum-cost-to-connect-two-groups-of-points/
bug:
  hints:
    - In the samples, no left house needs two cables.
    - Try 3 left and 3 right houses, where right houses 2 and 3 are only cheap for the same left house. What does the broken code do?
  broken: 'return best[all]'
  fixed: 'return Math.min(...best.map((price, set) => price + missing(set)))'
  why: One left house can have two cables. The broken line believes that the first cables of all left houses must already reach every right house.
---
A river flows through a village. There are `l` houses on the left side and `r` houses on the right side. Each cable joins one left house with one right house, and for each such pair you know the price.

Every house in the village needs at least one cable to the other side. A house can have several cables.

What is the lowest total price?

## Input

The first line has `l` and `r`. Then `l` lines follow with `r` numbers each. Number `j` in line `i` is the price of a cable from left house `i` to right house `j`.

## Output

Print the lowest total price.

## Limits

- `1 ≤ l ≤ 50`
- `1 ≤ r ≤ 10`
- each price is from `0` to `1,000,000`
