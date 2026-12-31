---
title: Keep the bears apart
level: hard
topic: trees
added: 2026-12-31T05:20:00+06:00
summary: Bears sleep at some places in a park. Put up the fewest nets so that no two of them can meet. Answer for many nights.
time: 3
memory: 512
samples: 2
notes:
  - In the first night, one net at place 2 keeps all three bears apart. In the second night, the places 1 and 2 are neighbours, so nothing helps. In the third night, there is only one bear.
  - In the first night, a net at place 2 or 3 is enough. In the second night, one is needed on each side of place 3.
hints:
  - Look at one night only, and go from the outside to the inside. When does a place really need a net?
  - Count at each place how many of its branches still have an open way to a bear. If a bear sleeps here, each of these branches needs a net. Otherwise, one net here is enough if there are two or more. If there is just one, wait.
  - For many nights, you cannot walk through the whole park each time. Only the places of the bears matter, and the places where the ways between them meet. Sort the bears in the order of a walk through the park, and add the meeting place of each two neighbours in this order. That is all you need.
quiz:
  options: [graphs, matching, union-find]
  tell: >-
    Each question is about a few points of a large network without rings. You can shrink the network to these points and the places where their ways meet.
thinking:
  limits: >-
    There are up to 100,000 places and up to 100,000 nights, but only 100,000 bears in all nights together. A walk through the whole park for each night is too slow. The work for a night must depend on its number of bears.
  slow: >-
    For each night, walk through the whole park from the outside to the inside and count open branches. This is right, but it takes n steps for each night.
  pattern: >-
    A place without a bear and with at most one branch that leads to bears only passes on what it gets. So long ways without any decision can be left out. What stays has at most twice as many places as there are bears.
  build: >-
    Walk once through the park from place 1, and number the places in the order in which you reach them. Store for each number the number of the place before it on the way from place 1. The meeting place of two places a and b with a smaller than b is then the smallest of these stored numbers from a + 1 to b. A table of doubled ranges answers this at once. For each night, sort the bears by number, add the meeting places of neighbours, and go through this list from the end. Each place passes its result on to the meeting place with the one before it in the list.
  corners: >-
    If two bears sleep at neighbouring places, print -1. Check this first, by looking at the place before each bear. A single bear needs no net. A meeting place can itself have a bear. Clear all counters after each night, but only at the places that you used.
complexity:
  time: O(n log n + s log s)
  space: O(n log n)
  why: The table takes n log n steps once. Here s is the number of bears in all nights, and sorting them is the largest part of each night.
method:
  name: Shrink the tree (virtual tree)
  spot:
    - Many questions about small groups in one tree
    - The groups are small in total
    - One walk through the tree answers a question
  steps:
    - Number the places in the order of a walk.
    - Sort the group and add the meeting places.
    - Link each place to the last one above it.
    - Run the usual walk on this small tree.
  why: >-
    In the order of the walk, each branch is one block. So if the ways of two bears meet at a place, there are also two neighbours in the sorted list that meet there. That is why the meeting places of neighbours are enough. In the small tree, no place is lost where something must be decided. The rule for the nets is right as well. If two open ways come together at a place without a bear, they must be cut at or below this place, and a net exactly here cuts them all and also the way up. If a bear sleeps here, no net can be put here, so each open branch must be cut below. If only one way is open, waiting is never worse, because a net further up cuts at least as much.
ways:
  - name: Try all sets of nets
    time: O(2ⁿ × n)
    note: For very small parks. Good for testing.
  - name: Walk through the whole park each night
    time: O(n × q)
    note: The same rule without the small tree. Fine for a few nights.
  - name: Small tree for each night
    time: O(n log n + s log s)
    note: Only the important places are visited.
tips:
  - If the places are numbered in the order of a walk, finding a meeting place becomes a question about the smallest value of a range.
  - Solve the task for one question on the whole tree first. Then ask which places do nothing, and leave them out.
  - Go through the sorted list from the end to the beginning. Then every place comes after all places below it, and you need no extra walk.
twists:
  - change: The roads have lengths, and you want the total length of the roads that join all bears.
    then: Add up the ways between neighbours in the sorted list, around the circle, and halve the sum.
  - change: Nets have different prices.
    then: Keep two best values for each place, one with an open way and one without. The nets on the long ways that you left out need the cheapest price of a way.
  - change: You may also put a net on a road.
    then: Then neighbours can be kept apart too. Each open branch below a bear is cut on its road.
practice:
  name: Kingdom and its Cities
  url: https://codeforces.com/problemset/problem/613/D
bug:
  hints:
    - In the samples, no bear has two open branches on the far side from place 1, seen from its own place.
    - A bear sleeps at place 1, and three ways lead from there to other bears. How many nets do you need?
  broken: 'if (bears.has(place)) nets += Math.min(1, open[place])'
  fixed: 'if (bears.has(place)) nets += open[place]'
  why: The broken line puts up at most one net below a bear. But a net cannot stand where the bear sleeps, so each branch with an open way needs its own net.
---
A park has `n` places, joined by `n - 1` paths. There is exactly one way between any two places.

Each night, some bears sleep at different places. The bears do not like each other. The rangers can put up nets, but only at places where no bear sleeps. No bear can pass a place with a net.

For each night, find the smallest number of nets so that no bear can walk to another one. If this is not possible, print `-1`.

## Input

The first line has `n`. Each of the next `n - 1` lines has a path with the two places that it joins.

The next line has `q`, the number of nights. Each of the next `q` lines has a night. It starts with the number of bears, and then the places where they sleep follow.

## Output

Print the answer for each night on its own line.

## Limits

- `1 ≤ n ≤ 100,000`
- `1 ≤ q ≤ 100,000`
- each night has at least one bear, and all nights together have at most `100,000`
