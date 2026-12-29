---
title: Festival paths
level: hard
topic: network-flow
added: 2026-12-29T06:17:00+06:00
summary: Visitors walk from the gate to the stage, and every place on the way gets crowded. How many can arrive in an hour?
time: 2
memory: 256
samples: 2
notes:
  - Places 2 and 3 let 5 and 4 visitors through, but all of them come to place 4, which can take only 7.
  - 3 visitors go over place 2 and 8 over place 3. The path between these places does not help.
hints:
  - If each path had a limit, this would be a well-known problem. But here the places have limits. Can you turn a place into a path?
  - Give each place two doors, one to enter and one to leave, and connect them inside with a single connection. What limit does it get?
  - The connection from the entry to the exit gets the limit of the place. A path goes from the exit of one place to the entry of the other, and the same in the other direction, without a limit. Then compute the largest flow.
quiz:
  options: [shortest-paths, greedy, union-find]
  tell: >-
    Many visitors are on their way at the same time, and each place has a limit. The question is how much can pass in total, not which way is the shortest.
thinking:
  limits: >-
    There are at most 200 places and 2,000 paths, so a method that searches through the whole network again and again is fine. But a place can have a limit of a million, so do not send visitors one by one.
  slow: >-
    Try all ways to share the visitors. Or send them along any free way until nothing works. This second idea is fast, but it can block a better plan, because it never takes back a choice.
  pattern: >-
    The method for the largest flow only knows limits on connections. A limit on a place is the same as a limit on a short corridor inside it, which everybody has to use. So you do not need a new method, only a new picture of the same park.
  build: >-
    Number the entry of place `i` as `i` and its exit as `i + n`. Add the corridor with its limit, and two connections without limit for each path. Then search for a way with free room from the exit of the gate to the entry of the stage, fill it up, and add the same amount of room in the opposite direction. Repeat this until no way is left.
  corners: >-
    The gate and the stage have no limit, so begin at the exit of the gate and stop at the entry of the stage. Each path works in both directions, so it needs two connections. If the stage cannot be reached, the answer is zero. The gate and the stage never have a direct path, or the answer would be endless.
complexity:
  time: O(V × E²) at worst
  space: O(V + E)
  why: There are 2n nodes and about 2m + n connections. Each search costs one walk through the network, and in practice only a few hundred are needed.
method:
  name: Split a place into two
  spot:
    - Something flows through a network, and the places have limits
    - Several ways must not share a place
    - You look for the cheapest places to block
  steps:
    - Give each place an entry and an exit.
    - Connect them with the limit of the place.
    - Lead each path from an exit to an entry.
    - Compute the largest flow as usual.
  why: >-
    Everybody who visits a place enters by its entry, and the only connection that leaves the entry is the corridor. So all visitors of a place use its corridor, and its limit is the limit of the place. On the other hand, every flow in the new network can be walked in the real park. So both have the same best value.
ways:
  - name: Send visitors along free ways, and never go back
    time: O(n + m) for each way
    note: Wrong. An early choice can block two better ones.
  - name: Largest flow with shortest ways first
    time: O(V × E²)
    note: The Edmonds-Karp method. Short, and fast enough for a few thousand connections.
  - name: Largest flow with levels
    time: O(V² × E)
    note: The Dinic method. Better for large networks, and the split of the places is the same.
tips:
  - Find out what is limited, places or connections. This decides how the network looks.
  - Store each connection next to its opposite one. Then `edge ^ 1` finds the partner.
  - Before you write new code, ask whether a small change of the picture turns the problem into a known one.
twists:
  - change: Close places so that nobody reaches the stage, for the lowest price
    then: Use the price as the limit. The largest flow is equal to the cheapest set of places.
  - change: How many ways are there that share no place?
    then: Give each place the limit 1.
  - change: The paths have limits as well
    then: Use these limits in place of the endless ones. Nothing else changes.
practice:
  name: Builder Takahashi
  url: https://atcoder.jp/contests/abc239/tasks/abc239_g
bug:
  hints:
    - In the samples, every useful way goes to places with larger and larger numbers.
    - Follow somebody who walks from a place with a large number back to a small one. Do they use the corridor of the first place?
  broken: 'connect(b, a, Infinity)'
  fixed: 'connect(b + n, a, Infinity)'
  why: The way back starts at the entry of the place and not at its exit. So visitors who go in this direction never use the corridor, and the limit of this place is ignored.
---
A festival park has `n` places, connected by `m` paths. Visitors come in at place `1`, the gate, and want to get to place `n`, the stage. Every path can be used in both directions, and it is so wide that it never gets too full.

But the places in between are narrow. In one hour, at most `c` visitors can pass through a place, and each place has its own limit `c`. The gate and the stage have no limit.

How many visitors can get from the gate to the stage in one hour, if they share the ways well?

## Input

The first line has `n` and `m`. The second line has `n - 2` numbers, the limits of the places `2` to `n - 1`. Each of the next `m` lines has two places that are connected by a path.

## Output

Print the largest number of visitors that can get to the stage in one hour.

## Limits

- `3 ≤ n ≤ 200`
- `1 ≤ m ≤ 2,000`
- Every limit is between `0` and `1,000,000`
- No path connects a place with itself, and no two paths connect the same places
- There is no direct path between the gate and the stage
