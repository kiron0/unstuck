---
title: Four paints for the huts
level: medium
topic: graphs
added: 2027-01-01T03:22:00+06:00
summary: Paint the huts with four colours so that neighbours differ. No hut has more than three neighbours.
time: 3
memory: 256
samples: 2
notes:
  - Hut 2 is a neighbour of hut 1, so it cannot get colour 1. Huts 3 and 4 have no path to hut 1.
  - There are no paths, so each hut gets colour 1.
hints:
  - Colouring a network can be very hard. But look at the numbers here. How many neighbours can a hut have, and how many colours are there?
  - Paint the huts one after another. Can it happen that all four colours are forbidden for a hut?
  - Three neighbours can forbid at most three colours, so one is always free. Go from hut 1 to hut n, and always take the smallest free colour. This is also the first list in the order that is asked for.
quiz:
  options: [backtracking, greedy, matching]
  tell: >-
    Things that are joined must be different, and nobody has as many neighbours as there are colours. Then no choice can ever lead to a dead end.
thinking:
  limits: >-
    There are up to 200,000 huts and 300,000 paths. Each path has to be looked at only a few times. Trying colours and taking them back is not possible with so many huts.
  slow: >-
    Try all colours for each hut with a recursion, and go back when two neighbours have the same colour.
  pattern: >-
    Usually, a bad early choice can make a colouring impossible. Here, the numbers prevent this. A hut has at most three neighbours, so there is always a fourth colour. That is why you never have to go back.
  build: >-
    Make a list of neighbours for each hut. Go through the huts in order of their numbers. Collect the colours of the neighbours that are already painted. Start with colour 1, and go on to the next one while it is in this collection. Paint the hut with it.
  corners: >-
    Neighbours with a larger number are not painted yet, so they forbid nothing. The park can fall into several parts, and this changes nothing, because each hut is visited anyway.
complexity:
  time: O(n + m)
  space: O(n + m)
  why: Each path is looked at once from each of its two huts, and there are at most four colours to test.
method:
  name: More colours than neighbours
  spot:
    - Joined items must get different labels
    - There is a small limit for the number of neighbours
    - Any valid answer, or the first one in order, is wanted
  steps:
    - Compare the number of labels with the most neighbours.
    - If there are more labels, no choice can fail.
    - Visit the items in order.
    - Give each one the smallest free label.
  why: >-
    When a hut is painted, at most three of its neighbours already have a colour. They forbid at most three of the four colours, so at least one is left. So the walk never gets stuck, and at the end, each path has two different colours, because the hut that was painted later looked at the earlier one. Now to the order. Hut 1 gets the smallest colour that is possible at all. For each later hut, the smaller colours are forbidden by huts that already have their final colour in the first list. And whatever a hut gets, the rest can always be painted. So no list that comes earlier can be valid.
ways:
  - name: Try and go back
    time: O(4^n)
    note: It finds the first list too, and because there are no dead ends, it is not even slow here. In general, it is.
  - name: Any order
    time: O(n + m)
    note: A search from hut to hut works as well, if you only need some valid colouring and not the first one.
  - name: Smallest free colour in order
    time: O(n + m)
    note: One loop over the huts.
tips:
  - Read the limits like a hint. "At most three neighbours" and "four colours" stand there for a reason.
  - To show that a greedy walk works, show that it can never get stuck.
  - If many answers are possible, a task often asks for the first one in order. Then each item takes the smallest value that still allows an end.
twists:
  - change: There are only two colours.
    then: Now a choice decides everything for a whole part of the park. Paint one hut, follow the paths, and check for contradictions.
  - change: There are only three colours.
    then: Now the walk can get stuck. It is still possible unless four huts are all neighbours of each other, but you have to visit the huts in a cleverer order.
  - change: Each hut may have up to d neighbours.
    then: With d + 1 colours, the same walk works. Usually, fewer colours are enough, but it is hard to find out how many.
practice:
  name: Flower Planting With No Adjacent
  url: https://leetcode.com/problems/flower-planting-with-no-adjacent/
bug:
  hints:
    - In the samples, no hut needs a colour larger than 2.
    - Three huts are all neighbours of each other. Colour 1 is taken, and colour 2 is taken too. What does the code do then?
  broken: 'if (taken.includes(colour)) colour++'
  fixed: 'while (taken.includes(colour)) colour++'
  why: The broken line moves on only once. The next colour can be taken as well, so you have to go on until you find a free one.
---
In a holiday park, there are `n` huts and `m` paths. Each path joins two huts, and because the park is quiet, no hut has more than three paths.

The huts get new paint. There are four colours with the numbers `1`, `2`, `3` and `4`. Two huts that are joined by a path must have different colours, so that guests can find their hut easily.

It is always possible to do this. Among all valid ways, find the one in which hut 1 has the smallest possible colour. If there is more than one, take the one with the smallest colour for hut 2, and so on.

## Input

The first line has `n` and `m`. Each of the next `m` lines has two different huts that are joined by a path. No two paths join the same huts.

## Output

Print `n` numbers in one line, the colours of hut 1, hut 2 and so on.

## Limits

- `1 ≤ n ≤ 200,000`
- `0 ≤ m ≤ 300,000`
- each hut has at most `3` paths
