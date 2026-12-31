---
title: Unbeaten in three contests
level: medium
topic: fenwick-trees
added: 2026-12-31T20:23:00+06:00
summary: Bakers took part in three contests. How many of them were never behind the same other baker in all three?
time: 3
memory: 256
samples: 2
notes:
  - Baker 4 was behind baker 1 in all three contests. Each of the others was better than any other baker at least once.
  - Baker 2 won everything, so all others are beaten.
hints:
  - Comparing all pairs is too slow. With only one contest, who is unbeaten? With two, how can sorting help?
  - Go through the bakers in the order of the first contest. Then all bakers that you have seen were better there. Which question about the other two contests is left?
  - Among the bakers so far with a better place in the second contest, is there one with a better place in the third one? You only need the best third place among them. This is the smallest value of a beginning, and a Fenwick tree keeps it up to date.
quiz:
  options: [segment-trees, greedy, two-pointers]
  tell: >-
    Three conditions have to be true at once. Sorting settles the first one, places in a tree the second one, and the stored smallest value the third one.
thinking:
  limits: >-
    With up to 200,000 bakers, comparing all pairs takes 40,000,000,000 steps. Sorting and some 20 steps for each baker are fine.
  slow: >-
    For each baker, go through all others and look for one that was better three times.
  pattern: >-
    You do not have to know who beats a baker, only if there is anybody. Among all bakers that are better in the first two contests, the one with the best third place is the most dangerous one. If this one does not beat you, nobody does.
  build: >-
    Sort the bakers by the first place. Take a Fenwick tree over the places of the second contest that gives the smallest value of a beginning, and fill it with a very large number. For each baker, ask for the smallest third place among all second places before the own one. If it is larger than the own third place, count this baker. Then put the third place into the tree at the second place.
  corners: >-
    The winner of any contest is always unbeaten. In the tree, a place may only get smaller, so keep the smaller one of the old and the new value. All places in a contest are different, so there are no ties.
complexity:
  time: O(n × log n)
  space: O(n)
  why: Each baker needs one question and one change in the tree, with about 18 steps each.
method:
  name: Sort by one value, tree for the other two
  spot:
    - Items are compared in three values
    - You ask if any item is better in all of them
    - All pairs are too many
  steps:
    - Sort by the first value.
    - Use the second value as the place in a tree.
    - Store the best third value there.
    - Ask before you put the item in.
  why: >-
    When it is the turn of a baker, the tree holds exactly the bakers with a better first place. The question looks only at better second places. So the smallest third place that comes back belongs to somebody who was better in the first two contests. If it is smaller than the own third place, this person was better in all three, and the baker is beaten. If it is larger, then all bakers who were better in the first two contests were worse in the third one, so nobody was better in all three. Bakers that come later have a worse first place, and they can never beat this one. So the decision is final at this moment.
ways:
  - name: Compare all pairs
    time: O(n²)
    note: Follows the rule word for word. Good for testing.
  - name: Segment tree
    time: O(n × log n)
    note: The same with smallest values of any range. It can do more than needed here.
  - name: Sorted list of strong bakers
    time: O(n × log n)
    note: Keep only bakers that nobody beats in the last two contests. Sorted by the second place, their third places fall. Then one search is enough, but you need a sorted set.
  - name: Fenwick tree with smallest values
    time: O(n × log n)
    note: Two short loops, and only beginnings are asked for.
tips:
  - With each condition that you settle by sorting, one is gone. Three conditions become a question about two, and the tree handles these.
  - A Fenwick tree works for smallest values too, as long as values only get smaller and you ask only for beginnings.
  - Such items that nobody beats in everything are called a Pareto front. You meet them when you compare phones by price, weight and battery.
twists:
  - change: You want to know for each baker how many others were better in all three contests.
    then: A smallest value is not enough for counting. Split the sorted list in halves, and count across the halves with a tree of counts.
  - change: There can be ties, and only strictly better places count.
    then: Handle all bakers with the same first place together. First ask for all of them, and only then put them into the tree.
  - change: There are only two contests.
    then: After sorting by the first one, a running smallest second place is enough, and no tree is needed.
practice:
  name: The day of the competitors
  url: https://www.spoj.com/problems/NICEDAY/
bug:
  hints:
    - In the samples, no important value in the tree is ever replaced by a worse one.
    - Baker 1 has the places 1, 1, 1 and baker 2 has the places 2, 2, 3. What does the tree know about beginnings after both of them?
  broken: 'tree[place] = third'
  fixed: 'tree[place] = Math.min(tree[place], third)'
  why: A place in the tree stands for several bakers. The broken line forgets the best one of them as soon as a worse one comes in.
---
In a small town, the same `n` bakers took part in three contests, for bread, for cake and for biscuits. In each contest, they got the places from `1` to `n`, without ties. Place `1` is the best.

A baker is called unbeaten if there is no other baker who had a better place in all three contests.

How many bakers are unbeaten?

## Input

The first line has `n`. Each of the next `n` lines has three numbers, the places of one baker in the three contests.

## Output

Print the number of unbeaten bakers.

## Limits

- `1 ≤ n ≤ 200,000`
- in each contest, each place from `1` to `n` appears exactly once
