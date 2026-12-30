---
title: The first pond together
level: easy
topic: linked-lists
added: 2026-12-30T12:20:00+06:00
summary: Two paper boats float from pond to pond down to the sea. Which is the first pond that both of them visit?
time: 1
memory: 256
samples: 2
notes:
  - The first boat floats over ponds 1, 2, 3 and 4, and the second one over 5, 3 and 4. They share ponds 3 and 4.
  - The first boat visits ponds 1 and 2, the second one ponds 3 and 4. They never share a pond.
hints:
  - Once both boats have visited the same pond, how does the rest of their ways look?
  - From there on, both ways are the same. So the two ways can only differ in the first part. If both boats have the same number of ponds left, they reach the first shared pond at the same time.
  - Count the ponds on both ways. Move the boat with the longer way forward until both have the same number left. Then move them together until they are at the same place.
quiz:
  options: [binary-search, geometry, heaps]
  tell: >-
    Each thing only knows the next one, and two such chains run into each other. You can only walk forwards.
thinking:
  limits: >-
    There are up to 200,000 ponds, and each way can be that long. Looking for each pond of one way in the other way takes far too many steps.
  slow: >-
    For each pond on the first way, walk along the whole second way and look for it.
  pattern: >-
    The ends of the two ways are the same, and only the beginnings differ. So line the ways up at their ends and not at their beginnings.
  build: >-
    Walk along each way once and count its ponds. Move the boat with more ponds forward by the difference. Now both have the same number of ponds in front of them. Move both one pond at a time until they are in the same one. If they reach the sea first, there is no such pond. From the shared pond, count the rest of the way.
  corners: >-
    Both boats can start in the same pond. One boat can start in a pond on the way of the other one. Either of the ways can be the longer one. If the ways never meet, both boats must reach the sea at the same time, so that the loop ends.
complexity:
  time: O(n)
  space: O(1)
  why: Each way is walked along at most three times. Apart from the list of ponds itself, only a few numbers are kept.
method:
  name: Line up the ends
  spot:
    - Two chains can run into each other
    - From some point on, they are the same
    - You can only walk forwards
  steps:
    - Count the length of both chains.
    - Move ahead in the longer one by the difference.
    - Walk in both at the same speed.
    - Stop at the first equal place.
  why: >-
    After the first shared pond, both ways have the same number of ponds up to the sea, because they are the same way. So if both boats have equally many ponds left, either both are still in front of the shared part, or both are in it. The boat that was moved ahead did not miss the shared pond, since it still has at least as many ponds left as the shorter way has in total. As both move together, they come to the first shared pond in the same step.
ways:
  - name: Compare all pairs
    time: O(n²)
    note: Needs no memory, but is far too slow here.
  - name: Mark the first way
    time: O(n)
    note: Mark each pond of the first way, and then take the first marked pond on the second way. It is very easy, but needs n marks.
  - name: Line up the ends
    time: O(n)
    note: Needs only two counters.
  - name: Swap at the end
    time: O(n)
    note: When a boat reaches the sea, let it start again at the pond of the other boat. After both have swapped, they have walked equally far and meet at the right pond.
tips:
  - Compare the ponds themselves and not something that is written on them. Two different ponds can look the same.
  - It helps to give the sea a number too, here 0. If both boats are at 0, they are at an equal place, and the loop ends by itself.
  - The same idea finds the lowest shared boss of two people in a company, if you know the boss of each person.
twists:
  - change: The water can also flow in a circle.
    then: First find out for both ways whether they end in a circle and where it starts. If both do, check whether it is the same circle.
  - change: There are many questions about pairs of ponds.
    then: Prepare jumps of 1, 2, 4 and more ponds. Then each question takes about log n steps.
  - change: Three boats start.
    then: Line up all three ways at their ends, and move all boats together.
practice:
  name: Intersection of Two Linked Lists
  url: https://leetcode.com/problems/intersection-of-two-linked-lists/
bug:
  hints:
    - In the samples, the way of the second boat is never the longer one.
    - The difference is below zero if the second way is longer. What does the second loop do then?
  broken: 'for (; ahead > 0; ahead++) second = next[second]'
  fixed: 'for (; ahead < 0; ahead++) second = next[second]'
  why: The broken line never moves the second boat, because after the first loop, the difference is not above zero any more. Then the boats pass the shared pond at different times.
---
On a hill, there are `n` ponds. The water of each pond flows through a small stream into one other pond or directly into the sea. It never flows in a circle, so all water reaches the sea at some point.

Two children fold paper boats. They put the first one into pond `a` and the second one into pond `b`. Each boat floats with the water from pond to pond until it reaches the sea.

Which is the first pond on the way that both boats visit? They do not have to be there at the same time.

## Input

The first line has `n`, `a` and `b`. The second line has `n` numbers. The number at place `i` is the pond into which pond `i` flows, or `0` if it flows into the sea.

## Output

Print the first pond that both boats visit, and the number of ponds from there to the sea, with this pond included. If there is no such pond, print `none`.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ a, b ≤ n`
