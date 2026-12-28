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
method:
  name: Shrink every circle to a point
  spot:
    - Arrows go in one direction
    - Everyone in a circle is equal for the question
    - You need a starting set, or an order
  steps:
    - Find the groups in which everyone reaches everyone.
    - Give each person the number of their group.
    - Go through all arrows and keep only those between different groups.
    - Solve the question on the groups. There are no circles any more.
  why: >-
    Nobody outside tells a group without incoming arrows, so you must inform someone there, and the cheapest is enough. Every other group can be followed back along the arrows. There are no circles, so this ends at a group without incoming arrows, and from there the news arrives. So these calls are needed, and they are enough.
ways:
  - name: Try every set of people
    time: O(2ⁿ × m)
    note: Up to about 15 people.
  - name: A search from each person
    time: O(n × (n + m))
    note: A few thousand people.
  - name: Find the groups with one or two deep searches
    time: O(n + m)
    note: Any size that fits into memory.
tips:
  - 'Two searches are easier to remember: note the order in which people finish, then search the reversed arrows in the opposite order.'
  - A group of one person is a group too.
  - Long chains break recursion at about 10,000 steps in many languages. Keep the path in your own list.
twists:
  - change: The fewest arrows to add so that everyone reaches everyone
    then: Count the groups without incoming and those without outgoing arrows. The larger number is the answer, if there is more than one group.
  - change: The most coins you can collect on a walk
    then: Add up the coins of each group, then find the best way through the groups in order.
  - change: Friendships work in both directions
    then: Then groups are simply connected parts, and union-find is enough.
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
