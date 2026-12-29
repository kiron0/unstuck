---
title: A relaxed party
level: medium
topic: trees
added: 2026-12-29T10:17:00+06:00
summary: At this party, nobody should meet the person who brought them into the club. Which guests make it the most fun?
time: 2
memory: 256
samples: 2
notes:
  - Members 2, 3 and 4 come. Member 1 brought all of them into the club, so member 1 stays at home.
  - Member 2 alone brings as much fun as members 1 and 3 together. One guest is fewer than two.
hints:
  - Look at one member and at all people below them. If this member comes, what does it mean for the people that they brought? And if the member stays at home?
  - Keep two results for each member, the best one for the group below if the member comes, and the best one if not. Both follow from the two results of the people that they brought.
  - If a member comes, add the "stays" results of all people that they brought. If a member stays at home, add for each of these people the better one of the two results. Go through the members from the last to the first.
quiz:
  options: [two-pointers, shortest-paths, binary-search]
  tell: >-
    Each member has one person above and some people below, and a choice for one member only changes what the direct neighbours can do.
thinking:
  limits: >-
    With 100,000 members, there are far too many guest lists. But you can look at each member and each link a few times.
  slow: >-
    Try all guest lists and leave out the forbidden ones. This works for about 20 members.
  pattern: >-
    The only way from the group below a member to the rest of the club goes through this member. So the group needs to report just two numbers, one for each choice of its top member. That is dynamic programming on a tree.
  build: >-
    Start with come = the fun of the member and stay = 0. Go through the members from the last to the first. Each one is finished when you reach it, because all people below have larger numbers. Add its results to the member above. To compare guest lists with the same fun, give each guest a small minus, so that a shorter list wins.
  corners: >-
    If a member stays at home, the people below do not have to come. So always take the better one of their two results. Member 1 can also stay at home, so compare both results at the end. In a long chain, a recursive program goes 100,000 calls deep and can crash.
complexity:
  time: O(n)
  space: O(n)
  why: Each member passes its two results up exactly once.
method:
  name: Two results for each node
  spot:
    - A tree, and a rule about direct neighbours
    - For each node, you choose one of a few states
    - The best total or the number of ways is asked
  steps:
    - Name the states of a node, such as taken and not taken.
    - Write down what each state allows for the children.
    - Go from the leaves to the root, and add up the results of the children.
    - Take the best state of the root.
  why: >-
    Fix the choice for one member. Then the groups below the people that they brought have no links to each other, so each one can be solved on its own, and the best results add up. By going from the leaves to the root, each result is made from finished ones. The choice for the top is the only thing that the rest of the tree must know, so two numbers are enough.
ways:
  - name: Try all guest lists
    time: O(2ⁿ × n)
    note: Good for checking small cases.
  - name: Come, or stay and look at the children again
    time: exponential
    note: The same groups are solved again and again. Stored results repair this.
  - name: Two results for each member
    time: O(n)
    note: The usual way. The same idea works for many rules on trees.
tips:
  - If parents always have smaller numbers than their children, a simple loop from the back replaces the whole recursion.
  - To break ties, multiply the main value by a number larger than any count and subtract the count. Then one number holds both.
  - Without parent numbers, make an order with a search from any node first, and go through it backwards.
twists:
  - change: How many guest lists are allowed at all?
    then: Multiply in place of adding. For a member who stays, multiply the sums of both numbers of the children.
  - change: Two guests also must not have been brought by the same person.
    then: If a member stays, at most one of the people below can come. Add all "stays" results and the largest gain of a single one.
  - change: Each member who stays at home must know a guest directly.
    then: Use three states, a guest, a member with a guest below, and a member who still needs the one above.
practice:
  name: House Robber III
  url: https://leetcode.com/problems/house-robber-iii/
bug:
  hints:
    - In both samples, whenever a member stays at home, everyone that they brought in comes.
    - A member stays at home. Must the people below come then?
  broken: 'stay[above] += come[member]'
  fixed: 'stay[above] += Math.max(come[member], stay[member])'
  why: The broken line makes everyone come whose bringer stays at home. Sometimes it is better when two members in a row stay at home.
---
A club has `n` members, numbered in the order in which they joined. Member `1` started the club. Each other member was brought in by one earlier member.

The club plans a party. Members feel relaxed only if the person who brought them in is not there. So nobody can be invited together with the person who brought them in. Each guest adds some fun to the party, and the total should be as large as possible.

If several guest lists have this total, the club takes one with as few guests as possible.

## Input

The first line has `n`. The second line has `n` numbers, the fun that each member adds. The third line has `n - 1` numbers. They say who brought in member `2`, member `3` and so on.

## Output

Print the largest total and the number of guests, on one line.

## Limits

- `2 ≤ n ≤ 100,000`
- the fun of each member is a number from `1` to `10,000`
