---
title: Low bridges
level: medium
topic: union-find
added: 2026-12-29T13:17:00+06:00
summary: Each road has a bridge with a limited height. How many towns can each truck reach from where it stands?
time: 3
memory: 256
samples: 2
notes:
  - The first truck fits under the bridges with 5 and 4 metres, and reaches the towns 1, 2 and 3. The second one fits under no bridge at town 4. The third one can go everywhere.
  - A truck with height 7 does not fit under a bridge with 6 metres.
hints:
  - For one truck, you could leave out all bridges that are too low and look at what is still connected. What changes if the next truck is a little lower?
  - A lower truck can use all roads of a higher one, and maybe some more. So if the trucks came from the highest to the lowest, roads would only be added. Who says that you must answer in the given order?
  - Sort the trucks and the roads by height, both from high to low. Before you answer a truck, join the towns of all roads that it can use. The answer is the size of the group of its town.
quiz:
  options: [strings, fast-powers, games]
  tell: >-
    Groups of towns only grow together, and the question is always about the group of one town.
thinking:
  limits: >-
    There are 100,000 roads and 100,000 trucks. A new search through the roads for each truck would take 10 billion steps.
  slow: >-
    For each truck, start a search in its town and use only roads that are high enough. That is fine for a few trucks.
  pattern: >-
    All questions are known before you have to answer the first one. So you can choose the order. In the right order, connections are only added and never removed, and that is exactly what union-find can do quickly.
  build: >-
    Sort the roads from the highest bridge to the lowest one. Sort the trucks in the same way, but remember their place in the input. Go through the trucks. While the next road has a bridge that is at least as high as the truck, join its two towns and add up the sizes of their groups. Then write the size of the group of the truck to its old place.
  corners: >-
    A truck that is exactly as high as the bridge still fits. If two towns are already in the same group, do not add the sizes again. A truck always reaches its own town, so the answer is at least 1. Print the answers in the order of the input.
complexity:
  time: O(m log m + q log q)
  space: O(n + m + q)
  why: Sorting takes the most time. After that, each road and each truck is handled once.
method:
  name: Answer the questions in a better order
  spot:
    - All questions are known from the start
    - Each question has a limit, and a larger or smaller limit only adds things
    - Adding is easy, but removing is hard
  steps:
    - Remember the place of each question.
    - Sort the questions and the things to add by the same limit.
    - Before each answer, add everything that the limit allows.
    - Write each answer to its old place.
  why: >-
    The answer to a question depends only on the roads that the truck can use, and not on other questions. So the order of the answers does not matter. If the trucks go from high to low, then each truck can use all roads of the trucks before it. At the moment of its answer, exactly the roads with high enough bridges have been joined, because the roads come in the same order.
ways:
  - name: A search for each truck
    time: O(q × (n + m))
    note: Fine for up to about a thousand trucks.
  - name: Sorted trucks and union-find
    time: O(m log m + q log q)
    note: The usual way when all questions are known.
  - name: A tree of the joins
    time: O((m + q) log n)
    note: Each join becomes a new node. Then questions can also be answered one by one, in any order.
tips:
  - Sort the places of the questions, and not the questions themselves. Then nothing gets lost.
  - Use one pointer for the roads that never goes back. This is what makes the second part fast.
  - Ask yourself in each task with many questions if they must be answered in order. Often they do not.
twists:
  - change: For two given towns, how high can a truck be at most to get from one to the other?
    then: Join the roads from high to low. The answer is the bridge at which both towns come into the same group.
  - change: Each town has some inhabitants, and you need their sum.
    then: Store the sum in place of the size. Joining works in the same way.
  - change: The next question is only known after the last answer.
    then: Then you cannot sort. Build the tree of the joins, and jump up in it as long as the bridge is high enough.
practice:
  name: Checking Existence of Edge Length Limited Paths
  url: https://leetcode.com/problems/checking-existence-of-edge-length-limited-paths/
bug:
  hints:
    - In the samples, no truck is exactly as high as a bridge.
    - The truck and the bridge both have 4 metres. Does the truck fit?
  broken: 'while (next < m && roads[next][2] > height) {'
  fixed: 'while (next < m && roads[next][2] >= height) {'
  why: The broken line leaves out bridges that are exactly as high as the truck. But the task says that such a truck still fits.
---
A country has `n` towns and `m` roads. Each road connects two towns and can be used in both directions. It goes under a bridge, and only trucks that are at most as high as this bridge fit.

There are `q` trucks. Each one stands in a town and has a height. How many towns can it reach, using as many roads as it likes? The town where it stands counts as well.

## Input

The first line has `n`, `m` and `q`. Each of the next `m` lines has `a`, `b` and `c`. There is a road between the towns `a` and `b`, and its bridge has the height `c`. Each of the last `q` lines has `s` and `h`, the town and the height of a truck.

## Output

For each truck, print the number of towns on its own line.

## Limits

- `2 ≤ n ≤ 100,000`
- `1 ≤ m, q ≤ 100,000`
- `1 ≤ c, h ≤ 1,000,000,000`
- `a` and `b` are never the same town, but there can be several roads between two towns
