---
title: More one-way streets for the town
level: hard
topic: graphs
added: 2027-01-01T17:16:00+06:00
summary: All streets are one-way. How many more do you need, so that each place can be reached from everywhere?
time: 2
memory: 256
samples: 2
notes:
  - The places 1, 2 and 3 form a ring, and a street leads from there to place 4. One street from 4 back to the ring is enough.
  - There are no streets yet. Three streets that form a ring are enough, and with two it is not possible.
hints:
  - Some places can already reach each other in both directions. What changes if you treat such a group as one single place?
  - After this, there are no circles any more. Some groups have no street coming in, and some have no street going out. What does each of these groups need?
  - One new street can help one group without a way in and one group without a way out at the same time. So how many streets are needed at least? Take care of the case with only one group.
quiz:
  options: [union-find, trees, network-flow]
  tell: >-
    The streets have a direction, and the question is who can reach whom. Groups that reach each other in both directions can be shrunk, and then counting is enough.
thinking:
  limits: >-
    There are up to 100,000 places and 200,000 streets. Checking all pairs of places is too much. Finding the groups takes one or two walks through all streets.
  slow: >-
    Try all sets of new streets, from small to large, and check each time if everything can be reached.
  pattern: >-
    Inside of a group, everything is fine already. Between the groups, there are no circles, so there is always a group where nothing comes in and one where nothing goes out.
  build: >-
    Find the groups of places that can reach each other. For every street between two different groups, note that the first one has a way out and the second one has a way in. Count the groups without a way in and the groups without a way out. If there is only one group, the answer is 0. Otherwise it is the larger one of the two counts.
  corners: >-
    If there is only one group, both counts are 1, but no street is needed. A place without any street is a group of its own and counts on both sides. There can be several streets between the same places, and a street can lead from a place to itself. Long chains are dangerous for a walk with recursion.
complexity:
  time: O(n + m)
  space: O(n + m)
  why: Each place and each street is visited a fixed number of times.
method:
  name: Shrink the groups and count the ends
  spot:
    - Links have a direction
    - Everybody should reach everybody
    - The fewest new links are asked
  steps:
    - Find the groups that reach each other.
    - Mark the groups with a way in or a way out.
    - Count the groups without a way in.
    - Count the groups without a way out.
    - Take the larger count, or 0 for one group.
  why: >-
    Every group without a way in needs a new street that leads into it, and every group without a way out needs one that leads away. One street can do each of these jobs only once. So at least as many streets are needed as the larger count says. This number is also enough. From every group, you come to one without a way out, and every group can be reached from one without a way in. Choose pairs of a start and an end, so that the end can be reached from the start. Connect the end of each pair with the start of the next one, and the last one with the first. Now they are all on one large ring. Each start or end that is left over gets a street too, always one of each kind together as long as possible.
ways:
  - name: Try new streets
    time: far too much
    note: Only for about five places. Good for testing.
  - name: Ask for each pair who can reach whom
    time: O(n × (n + m))
    note: One search from each place also finds the groups. Fine up to some thousands of places.
  - name: Groups in one walk
    time: O(n + m)
    note: The walk of Tarjan finds all groups. Then you only count.
tips:
  - For questions about who reaches whom on one-way links, first shrink the groups. What is left has no circles.
  - Write the walk with your own stack. A chain of 100,000 places is too deep for recursion in many languages.
  - Test one single place, a full ring, and places without any streets. These three show most mistakes.
twists:
  - change: It is enough if everything can be reached from place 1.
    then: Count only the groups without a way in, and leave out the group of place 1.
  - change: The streets have two directions, and no single closed street may split the town.
    then: Shrink the parts that are not split by one street. The rest is a tree. With k ends, you need k / 2 new streets, rounded up.
  - change: You also want to see the new streets.
    then: Find pairs of a start and an end with a walk, as in the reason above, and print the streets of the ring.
practice:
  name: Proving Equivalences
  url: https://open.kattis.com/problems/equivalences
bug:
  hints:
    - In the samples, there are as many groups without a way in as groups without a way out.
    - From one place, streets lead to three other places, and nothing leads back. How many new streets do you need?
  broken: 'return count(hasWayIn)'
  fixed: 'return Math.max(count(hasWayIn), count(hasWayOut))'
  why: The groups without a way out need a new street too. The broken line forgets them, so it is wrong if there are more of them.
---
A town has `n` places and `m` streets. All of them are one-way streets. A street `a b` leads from place `a` to place `b`.

Today, you cannot get from every place to every other place. The town wants to change this with new one-way streets. A new street can lead from any place to any other place.

What is the smallest number of new streets, so that each place can be reached from each other place?

## Input

The first line has `n` and `m`. Each of the next `m` lines has one street `a b`.

## Output

Print the smallest number of new streets.

## Limits

- `1 ≤ n ≤ 100,000` and `0 ≤ m ≤ 200,000`
- `1 ≤ a, b ≤ n`
