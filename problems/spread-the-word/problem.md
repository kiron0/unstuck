---
title: Spread the word
level: hard
topic: graphs
added: 2026-12-28T21:31:00+06:00
summary: People pass news on, but only to certain others. Inform the cheapest few so that everyone hears it.
time: 2
memory: 256
samples: 2
notes:
  - Nobody tells person 1, so you must. The news then goes to 2, 3 and 4 by itself.
  - Persons 1 and 2 hear it from nobody. Person 3 hears it from both, and 4 and 5 tell each other.
hints:
  - Whom must you inform in any case? And what about two people who tell each other, but hear nothing from anyone else?
  - In a group where the news goes round to everyone, it does not matter who hears it first. Treat such a group as one person.
  - Between these groups, the news never comes back. A group that hears from another group costs nothing. In every other group, inform the cheapest member.
quiz:
  options: [union-find, shortest-paths, greedy]
  tell: >-
    Arrows go in one direction, and "everyone in this group reaches everyone else" makes them equal. These groups are the strongly connected components, and without the arrows inside them, no circle is left.
thinking:
  limits: >-
    100,000 people and 200,000 arrows. You can walk through the whole network a few times, but not once for each person.
  slow: >-
    For each person, find out who hears the news from them. Then choose the cheapest set that covers everyone. The searches overlap almost completely, and choosing a set is hard in general.
  pattern: >-
    Circles are what makes the network confusing. Everyone on a circle hears the same news. Shrink each group into one point, and the picture becomes simple: news flows only forward, and only the points at the beginning need your help.
  build: >-
    Find the groups in one deep search. Give each person a number in the order of the visit, and remember the lowest number that they can get back to. If that is their own number, everyone still open above them forms a group. Then mark each group that an arrow from another group enters.
  corners: >-
    An arrow inside a group does not count, since the news still has to come from outside. Arrows to a finished group must not lower the number. A long chain breaks recursion, so keep the path in a list.
complexity:
  time: O(n + m)
  space: O(n + m)
  why: Every person and every arrow is handled once in the search and once afterwards.
practice:
  name: Checkposts
  url: https://codeforces.com/problemset/problem/427/C
bug:
  hints:
    - In the samples, people who tell each other also hear from someone else. What if nobody else tells them?
    - An arrow stays inside a group. Does the group hear the news because of it?
  broken: hears[group[friend]] = 1
  fixed: if (group[friend] !== group[person]) hears[group[friend]] = 1
  why: The broken line counts arrows inside a group. Two people who only tell each other would then never need a call, although no news can reach them.
---
You have news for `n` people. Each person passes news on to certain others as soon as they hear it. This works in one direction: that Ana tells Ben does not mean that Ben tells Ana.

You inform some people yourself, and informing person `i` costs `c` coins. Find the lowest total cost so that everyone hears the news.

## Input

The first line has `n` and `m`. The second line has the cost of informing each person. Each of the next `m` lines has `a` and `b`: person `a` passes news on to person `b`.

## Output

Print the lowest total cost.

## Limits

- `2 ≤ n ≤ 100,000`
- `1 ≤ m ≤ 200,000`
- Every cost is between `1` and `1,000,000,000`
