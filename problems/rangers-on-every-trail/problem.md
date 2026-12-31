---
title: Rangers on every trail
level: hard
topic: network-flow
added: 2026-12-31T03:30:00+06:00
summary: Every trail down a mountain needs some rangers, but not too many. How few rangers can do the whole job?
time: 2
memory: 256
samples: 2
notes:
  - Two rangers are enough. One walks 1, 2, 4 and the other one 1, 3, 4, because the trail from 2 to 3 needs nobody.
  - The trail to place 2 needs two rangers, but only one of them can go on from there.
hints:
  - Think of the rangers as a stream from place 1 to place n. What is different from the usual question about the largest stream?
  - Each trail must carry at least some amount. So put this amount on every trail first. At which places does more arrive than leave, or the other way round?
  - Repair this with a second network. An extra source sends in what is too much at a place, and an extra sink takes out what is missing. If everything can be moved, there is a plan. Then push as much as possible back from place n to place 1 to save rangers.
quiz:
  options: [matching, greedy, shortest-paths]
  tell: >-
    Something moves through a network, and each connection has limits. The smallest amount must be there first, and then you can only move the rest around.
thinking:
  limits: >-
    There are up to 100 places and 1,000 trails. A search through the network takes about 3,000 steps, so even several thousand searches are fast.
  slow: >-
    Try all numbers of rangers for all trails, and check that at each place between, as many arrive as leave. This works for about 6 trails with small limits.
  pattern: >-
    Take away what each trail needs in any case. What is left is a normal network without lower limits, but the places are no longer balanced. Balancing them is a question about the largest stream.
  build: >-
    Give each trail the room u - l. For each place, compute what comes in minus what goes out if every trail carries exactly l. Places with too much get a pipe from the extra source, and places with too little get a pipe to the extra sink. Add a trail without a limit from place n back to place 1. If the largest stream does not fill all pipes of the extra source, the answer is -1. Otherwise, the amount on the trail back is the number of rangers in one plan. Remove this trail, and send as much as possible from n to 1 through what is left. Each unit saves one ranger.
  corners: >-
    A trail can need nobody, and l can be equal to u. Several trails can join the same two places. If no trail needs anybody, the answer is 0. A place without a way out makes the plan impossible if a trail to it needs rangers.
complexity:
  time: O(k × (n + m))
  space: O(n + m)
  why: Here k is the number of searches. In such a network, it is at most a few thousand.
method:
  name: Lower limits with an extra source and sink
  spot:
    - Each connection has a smallest amount
    - What goes in must come out
    - The total should be as small as possible
  steps:
    - Put the smallest amounts on all connections.
    - Balance the places with an extra source and sink.
    - Read off the amount of this plan.
    - Send back from the end to the start what is not needed.
  why: >-
    A plan with amounts from l to u is the same as amounts from 0 to u - l on top of the lower limits. At each place, the extra amounts must repair the difference that the lower limits leave. The pipes of the extra source and sink are exactly these differences. So a plan exists if and only if all of them can be filled. Every other plan differs from this one by streams through the free room. A smaller plan means a stream from n to 1 in this room, and if no more can be sent, no smaller plan exists. As all trails go downhill, there are no rings, so each unit of the stream is one ranger on a real walk from 1 to n.
ways:
  - name: Try all amounts
    time: exponential
    note: Good for testing with few trails.
  - name: Search the number of rangers by halving
    time: O(k × (n + m) × log r)
    note: Limit the trail back to a number, and check whether a plan exists. No second step, but many runs.
  - name: One plan, then send back
    time: O(k × (n + m))
    note: Two calls of the same function.
tips:
  - Write the search for the largest stream as a function of a start and a goal. Here you need it twice.
  - Draw a trail with l = 1 and u = 3 and follow the numbers by hand. After that, the extra source and sink are easy to remember.
  - The amount on a connection is the room of its way back. You do not need a separate list.
twists:
  - change: As many rangers as possible should walk.
    then: After the first plan, send as much as possible from 1 to n, and add it.
  - change: Each ranger costs something for each trail.
    then: Use a search for the cheapest way in place of the plain search.
  - change: The network may have rings.
    then: A stream may then turn in a ring without any ranger. Decide whether this is allowed, and check that each ring is connected to a real walk.
practice:
  name: Flow Construction
  url: https://codeforces.com/problemsets/acmsguru/problem/99999/176
bug:
  hints:
    - In the samples, the first plan that is found already has the smallest number.
    - The first plan sends some rangers. Could one of them do the work of two?
  broken: 'return rangers'
  fixed: 'return rangers - send(n, 1)'
  why: The broken line stops at the first plan. This plan is allowed, but it does not have to be the smallest one. One ranger might walk along trails for which the plan uses two.
---
On a mountain, there are `n` places with the numbers 1 to `n`. Place 1 is at the top, and place `n` is in the valley. There are `m` trails. Each one leads downhill from place `a` to place `b`, and `a` is always smaller than `b`.

In the evening, rangers walk down the mountain and check the trails. Each ranger starts at place 1 and walks along trails until place `n`. Trail `i` needs at least `l` rangers in total, and at most `u` rangers may use it, because it is easily damaged.

What is the smallest number of rangers for this?

## Input

The first line has `n` and `m`. Each of the next `m` lines has a trail with four numbers `a`, `b`, `l` and `u`.

## Output

Print the smallest number of rangers. If there is no way to follow all rules, print `-1`.

## Limits

- `2 ≤ n ≤ 100`
- `1 ≤ m ≤ 1,000`
- `0 ≤ l ≤ u ≤ 1,000`
