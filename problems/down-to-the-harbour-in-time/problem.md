---
title: Down to the harbour in time
level: hard
topic: network-flow
added: 2027-01-02T20:14:00+06:00
summary: Narrow paths let only a few people in each hour. How many can reach the harbour before the storm?
time: 2
memory: 256
samples: 2
notes:
  - Two people take the path over place 2, and three people take the direct path. Everybody arrives after at most 4 hours.
  - The only way takes 3 + 3 = 6 hours, but the storm comes after 5 hours.
hints:
  - A path can be used again in the next hour by other people. So how is this different from pipes that can be used only once?
  - Draw the same map once for each hour. What does it mean to be at a place at a certain hour, and where does a path lead on this drawing?
  - People may also wait. What do you have to draw for somebody who stays at a place for one hour?
quiz:
  options: [shortest-paths, dynamic-programming, graphs]
  tell: >-
    As many units as possible move from one place to another, and each link lets only a limited number through.
thinking:
  limits: >-
    There are at most 50 places and 50 hours, so there are at most 2,550 pairs of a place and an hour. With 100 paths, this gives about 7,500 links, which is small enough for a flow.
  slow: >-
    Send the people one by one on all possible ways, with all possible waiting times.
  pattern: >-
    The limits belong to hours and not to the whole time. So make the hour a part of the place.
  build: >-
    Make a point for each place at each hour from 0 to s. A path from a to b with t hours leads from a at hour h to b at hour h + t, for each h where this is not too late. It lets p people through. A link from each place at hour h to the same place at hour h + 1 stands for waiting, and it has room for everybody. Now ask for the largest flow from place 1 at hour 0 to place n at hour s. The answer is this flow, but not more than g.
  corners: >-
    Somebody who arrives early waits at the harbour, so waiting is needed there too. Waiting at the beginning is important, because a narrow path lets only a few people in each hour. The paths go in one direction only.
complexity:
  time: O(g × s × (n + m))
  space: O(s × (n + m))
  why: Each search looks at each link at most once, and it brings at least one more person to the harbour.
method:
  name: One copy of the map for each hour
  spot:
    - Links have a limit for each time step
    - Moving takes time
    - There is a last moment
  steps:
    - Use pairs of place and time as points.
    - Let each move lead into the future.
    - Add links for waiting.
    - Find the largest flow.
  why: >-
    A plan tells for each person where they are at each hour. This is a walk through the points from hour 0 to hour s, which uses either a path or a waiting link at each step. Two people use the same link of the drawing exactly if they enter the same path in the same hour. So the limit of this link is exactly the limit of the path for this hour. This means that a plan for some people is the same as a flow of this size. The other way round, each flow with whole numbers can be split into single walks, and each walk is a plan for one person. So the largest flow is the largest number of people. All links lead into the future, so nobody can walk in circles or arrive before they left.
ways:
  - name: All plans
    time: O(mᵍ)
    note: Only for very few people and hours.
  - name: Flow over hours
    time: O(g × s × (n + m))
    note: A simple search for more ways is enough.
  - name: Cheapest flow with the time as the price
    time: O(g × m × n)
    note: Find ways from fast to slow on the normal map. A way with length d can send a new group in each of the s - d + 1 hours. Good if s is huge.
tips:
  - If a limit holds for each hour, make the hour a part of the state.
  - Waiting is a move too. Do not forget to draw it.
  - Check how large the drawing gets before you start to code.
twists:
  - change: You want to know how many hours are needed until all g people are there.
    then: Guess the number of hours and test it, or add one more copy of the map again and again until the flow is g.
  - change: Each place has room for only a few people.
    then: Give the waiting links this limit. If passing through counts too, split each point into an entry and an exit.
  - change: A path is blocked at some hours.
    then: Leave out its links for these hours.
practice:
  name: Avoiding the Apocalypse
  url: https://open.kattis.com/problems/avoidingtheapocalypse
bug:
  hints:
    - In the samples, nobody has to wait before the harbour.
    - Three people stand at the beginning of a path that takes 1 hour and lets in 1 person each hour. There are 3 hours. How many arrive?
  broken: 'const room = place === harbour ? people : 0'
  fixed: 'const room = people'
  why: The broken line allows waiting only at the harbour. But if a path is narrow, people must wait in front of it until it is their turn.
---
A group of `g` people is at place 1 in the mountains. In `s` hours, a big storm comes, and everybody who is at the harbour by then is safe. The harbour is place `n`.

There are `m` paths, and each one leads in one direction, from a place `a` to a place `b`. They are narrow, so at the beginning of each hour, at most `p` people can enter a path. After `t` hours, these people arrive at its end. In the next hour, `p` other people can enter it, even if the first ones are still on their way.

People can wait at each place as long as they like.

How many people can be at the harbour after at most `s` hours?

## Input

The first line has `n`, `m`, `g` and `s`. Then `m` lines follow with `a`, `b`, `p` and `t`.

## Output

Print the largest number of people who reach the harbour in time.

## Limits

- `2 ≤ n ≤ 50`
- `1 ≤ m ≤ 100`
- `1 ≤ g ≤ 1,000`
- `1 ≤ s ≤ 50`
- `1 ≤ p ≤ 100` and `1 ≤ t ≤ 50`
- `a` and `b` are different
