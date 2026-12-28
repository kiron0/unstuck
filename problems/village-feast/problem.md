---
title: Village feast
level: hard
topic: trees
added: 2026-12-28T21:30:00+06:00
summary: Everyone in the valley walks to one feast. Choose the village that keeps the total walk the shortest.
time: 2
memory: 256
samples: 2
notes:
  - The feast is in village 3, where three people live already. One person walks 8 kilometres from village 1, and one walks 7 from village 4.
  - With the feast in village 1, only one person has to walk, and the way is 2 kilometres long.
hints:
  - For one fixed village, a single walk through the valley gives the total. What changes when the feast moves to the village next door?
  - When the feast moves along a path, some people get closer by exactly its length, and all others get farther by the same length.
  - Count the people behind each path once. Then start with the total for village 1, and get every other total from its neighbour in one step.
quiz:
  options: [shortest-paths, dynamic-programming, binary-search]
  tell: >-
    There is only one way between any two places, and you need an answer for every place. Solve it for one root, then move the root along each edge and repair the answer.
thinking:
  limits: >-
    100,000 villages. One walk through all of them is cheap, but one walk for each possible village would be 10 billion steps.
  slow: >-
    Try every village, and add up the ways of all people with a search. Two neighbouring villages have almost the same result, and yet you start from zero.
  pattern: >-
    Do not compute each answer, compute the difference between neighbours. A path cuts the valley into two sides. Moving the feast across it is good for one side and bad for the other, by the same length for everyone.
  build: >-
    Walk from village 1 and note the order. Go backwards through the order to count the people behind each path and to add up the total for village 1. Then go forwards. The total of a village is the total of the one before it, plus the length for all people on the near side, minus the length for those behind.
  corners: >-
    Villages can be empty, so count people and not villages. A deep valley breaks recursion, so keep the order in a list. When two villages are equally good, take the lower number.
complexity:
  time: O(n)
  space: O(n)
  why: Two passes over the same list of villages.
method:
  name: Move the root to a neighbour
  spot:
    - You need an answer for every place in a tree
    - The answers of two neighbours are almost equal
    - There is only one way between two places
  steps:
    - Choose a root, and write down the places in search order.
    - Go backwards, and add up for each branch what you need. This gives the answer for the root.
    - Work out how the answer changes when you cross one path.
    - Go forwards, and get each answer from the place before it.
  why: >-
    Crossing a path of length `c` brings everyone behind it `c` closer, and takes everyone else `c` farther away. No other part of any walk changes. So the difference is exact, and starting from one right answer, all the others are right too.
ways:
  - name: A search from each village
    time: O(n²)
    note: Up to about 5,000 villages.
  - name: Two passes
    time: O(n)
    note: All answers at once.
  - name: Walk towards the crowd
    time: O(n)
    note: Go on as long as more than half of all people are ahead. It finds one best village.
tips:
  - Test with a star and with a long chain, and compare with a search from each village.
  - Write the change for one path with numbers first, such as 3 people here and 2 there.
  - The totals can reach 500 trillion here. Use 64 bits in C++.
twists:
  - change: The longest way from each village
    then: A maximum cannot be subtracted. Keep the two longest branches of each place, and use the second when you come from the first.
  - change: Two feasts
    then: Cut each path in turn, and find the best village on both sides.
  - change: People walk at most `d` kilometres
    then: Count the people for each distance, or split the tree at its centre.
practice:
  name: Tree Distances II
  url: https://cses.fi/problemset/task/1133
bug:
  hints:
    - In both samples, there are as many people as villages.
    - Which number describes the crowd on the near side of a path?
  broken: total[place] = total[near] + (n - 2 * behind[place]) * length[place]
  fixed: total[place] = total[near] + (everyone - 2 * behind[place]) * length[place]
  why: The people on the near side are all people minus those behind the path. The broken line uses the number of villages instead, which only works if the two happen to be equal.
---
A valley has `n` villages and `n - 1` paths. There is exactly one way between any two villages.

All people of the valley meet for a feast in one village. Everyone walks there on their own. Choose the village so that the total length of all walks is as short as possible.

## Input

The first line has `n`. The second line has the number of people in each village. Each of the next `n - 1` lines has `a`, `b` and `c`: a path of `c` kilometres connects villages `a` and `b`.

## Output

Print two numbers: the best village and the total length of all walks to it. If several villages are equally good, take the one with the lowest number.

## Limits

- `2 ≤ n ≤ 100,000`
- Every village has between `0` and `1,000` people
- Every path is between `1` and `100` kilometres long
