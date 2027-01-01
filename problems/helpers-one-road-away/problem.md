---
title: Helpers one road away
level: hard
topic: network-flow
added: 2027-01-01T21:10:00+06:00
summary: Helpers can stay in their village or go to a neighbouring one. How many of the needed places can be filled?
time: 2
memory: 256
samples: 2
notes:
  - Two helpers go from village 1 to village 2, and one stays. Village 3 needs two helpers, but only village 2 is next to it, and the one helper there can go. So 1 + 2 + 1 = 4 places are filled.
  - There is no road, so everybody stays. Village 1 has more helpers than it needs, and nobody can get to village 2.
hints:
  - Each helper makes one choice, to stay or to take one road. Draw each village twice, once for the morning and once for the evening. Which connections are there?
  - Helpers are like water that flows from the morning side to the evening side. How much can start in each village, and how much can arrive?
  - Add a source that gives each village its helpers, and a sink that takes as many as are needed. Then the largest flow is the answer.
quiz:
  options: [matching, shortest-paths, dynamic-programming]
  tell: >-
    Amounts move from one side to the other, with a limit on what starts and on what arrives. This is a largest flow.
thinking:
  limits: >-
    There are up to 100 villages, 200 roads and 100,000 helpers. Trying all choices is hopeless. The network has only about 200 places and 700 links, so many searches through it are no problem.
  slow: >-
    Let each helper choose in all possible ways, and count the filled places each time.
  pattern: >-
    Nobody may move twice. If each village is drawn once, water could flow through it. With a morning and an evening copy, every way has exactly one step.
  build: >-
    Link the source to each morning copy with the number of helpers there. Link each evening copy to the sink with the number of needed helpers. Link the morning copy of a village to its own evening copy and to those of its neighbours, without a limit. Then look for a way from the source to the sink with room left. Push as much as fits, and open the way back by the same amount. Repeat this until there is no way.
  corners: >-
    Each road can be used in both directions. A village can have no helpers, or need none. More helpers than needed in one village do not count. There may be no roads.
complexity:
  time: O(f × n²)
  space: O(n²)
  why: Here f is the number of searches. With shortest ways it stays small, and each search looks at a table with about 4 × n² entries.
method:
  name: Two copies of each place and a flow
  spot:
    - Many equal units are moved
    - Each unit can move only one step
    - There are limits at the start and at the end
  steps:
    - Make a morning and an evening copy of each place.
    - Link the source and the sink with the limits.
    - Link the copies where a step is allowed.
    - Push flow until no way is left.
  why: >-
    Every plan of the helpers is a flow. Each helper who fills a place goes from the source to the morning copy, over one link to the evening copy, and to the sink. The limits hold, because a village cannot send more than it has, and only needed helpers count. On the other hand, each flow with whole numbers tells how many helpers go along each link, and this is a plan. All limits are whole numbers, so the search always finds a largest flow with whole numbers. It stops only if there is no way with room left, and then the links without room cut the source from the sink. No flow can be larger than such a cut.
ways:
  - name: Try all choices
    time: O((roads + 1)^helpers)
    note: Only for about 7 helpers. Good for testing.
  - name: Pairs of helpers and needed places
    time: O(helpers × links)
    note: Treat each helper alone. With 100,000 helpers, this is slow.
  - name: Largest flow
    time: O(f × n²)
    note: Equal helpers are moved together in large groups.
tips:
  - If something may move only once, give each place two copies, one for before and one for after.
  - Equal units belong together. Use one link with a number, not many links.
  - To find out whether all needs can be met, compare the largest flow with the sum of all needs.
twists:
  - change: Each road can be used by at most c helpers.
    then: Write c on the links between the copies instead of no limit.
  - change: Helpers may take up to two roads.
    then: Link each morning copy with all evening copies that are at most two roads away.
  - change: Each road has a price, and the needs should be met as cheaply as possible.
    then: Write the prices on the links, and look for a cheapest flow.
practice:
  name: Soldier and Traveling
  url: https://codeforces.com/problemset/problem/546/E
bug:
  hints:
    - In the samples, helpers walk only from the first village of a road to the second one.
    - A road is given as "1 2". Village 2 has the helpers, and village 1 needs them. Can they get there in the broken code?
  broken: 'for (const [from, to] of [[a, b]]) room[from][n + to] = NO_LIMIT'
  fixed: 'for (const [from, to] of [[a, b], [b, a]]) room[from][n + to] = NO_LIMIT'
  why: A road can be used in both directions. The broken line adds only the direction in which the road is written in the input.
---
After a storm, `n` villages need helpers. This morning, there are some helpers in each village. Until the evening, each helper can stay where they are, or walk along exactly one road to a neighbouring village. Nobody can walk further than that.

In the evening, each village needs a certain number of helpers. If more come, the additional ones have nothing to do. What is the largest number of needed places that can be filled in all villages together?

## Input

The first line has `n` and `m`. The second line has `n` numbers, the helpers in each village this morning. The third line has `n` numbers, the helpers that each village needs in the evening. Each of the next `m` lines has two villages `a b` that are joined by a road.

## Output

Print the largest number of places that can be filled.

## Limits

- `1 ≤ n ≤ 100` and `0 ≤ m ≤ 200`
- the numbers of helpers are from `0` to `1,000`
- a road always joins two different villages
