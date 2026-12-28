---
title: Two buses
level: medium
topic: graphs
added: 2026-12-28T22:29:00+06:00
summary: Children who quarrel must sit in different buses. Send as few of them as possible in the old one.
time: 2
memory: 256
samples: 2
notes:
  - Child 2 takes the old bus, and so does child 5. Everyone else fits into the new one without a quarrel.
  - All three quarrel with each other, so two of them would always share a bus.
hints:
  - Put one child into a bus. What does that decide about the children they quarrel with, and about the next ones after that?
  - One choice settles a whole group. If you ever need one child in both buses, the trip is impossible. How many ways are left for each group?
  - Each group splits into two sides, and only the sides can be swapped. The groups do not touch each other. So send the smaller side of each group in the old bus.
quiz:
  options: [union-find, greedy, matching]
  tell: >-
    Everything is split into two sides, and every connection must go across. Once one item has a side, all others in its group follow. Such a graph is called bipartite, and you test it by colouring.
thinking:
  limits: >-
    100,000 children and 200,000 quarrels. You can look at each child and each quarrel a few times. Trying out seats is out of the question.
  slow: >-
    Try both buses for every child. That gives `2^n` plans, but nearly all of them break at the first quarrel. The rules leave far less freedom than it seems.
  pattern: >-
    A quarrel means "not the same". With only two buses, "not this one" already names the other. So the first child of a group decides everything, and the sides alternate along every chain of quarrels.
  build: >-
    Go through the children. If one has no side yet, give them side `0` and start a walk. Everyone they quarrel with gets the other side. If someone already has the same side, print `-1`. Count both sides of the group while you walk, and add the smaller count.
  corners: >-
    Choose the smaller side for each group on its own, not once for all groups. A child without a quarrel is a group too, with sides of `1` and `0`, and takes the new bus. The same quarrel can appear twice, and that changes nothing.
complexity:
  time: O(n + m)
  space: O(n + m)
  why: Every child is visited once, and every quarrel is seen from both ends.
method:
  name: Colour with two colours
  spot:
    - Everything must be split into two sides
    - The rules only say that two items are different
    - One choice forces the next one
  steps:
    - Take an item without a side, and give it the first side.
    - Walk through its group. Each neighbour gets the opposite side.
    - If a neighbour already has the same side, there is no solution.
    - Handle each group on its own, and choose which of its sides is which.
  why: >-
    Along a chain of rules the sides have to alternate, so the first child fixes everyone in the group. There are only two plans for each group, and one is the other with the buses swapped. If both ends of a rule get the same side, the chain between them closes to a circle of odd length, and such a circle can never alternate. Different groups share no rule, so the best choice for each is the best overall.
ways:
  - name: Try both buses for every child
    time: O(2ⁿ × m)
    note: Up to about 20 children.
  - name: Colour group by group
    time: O(n + m)
    note: One walk through everything.
  - name: Union-find with opposites
    time: O((n + m) α(n))
    note: Join each child with the opposite of the other. Good when the quarrels arrive one after another.
tips:
  - Use three values for the side, such as `-1`, `0` and `1`. Then you see at once who has not been visited.
  - Check every rule, also those that lead back to a visited item. That is where the contradictions are.
  - Test a triangle, a square, and a child without any quarrel.
twists:
  - change: Some rules say "these two must share a bus"
    then: Walk over them too, but keep the side in place of changing it.
  - change: The old bus has exactly `s` seats, and all must be used
    then: Each group offers two sizes. Find out with a knapsack whether you can reach `s`.
  - change: There are three buses
    then: The next child is no longer forced, and no fast method is known. Look for something special in the task.
practice:
  name: Building Teams
  url: https://cses.fi/problemset/task/1668
bug:
  hints:
    - In the samples, the first child of each group is never on the smaller side alone. Try a child 1 who quarrels with two others.
    - Which side does the code send in the old bus, and is that always the smaller one?
  broken: old += sides[1]
  fixed: old += Math.min(...sides)
  why: The broken line always takes the side opposite the first child. That side can be the larger one, and then swapping the two buses would be better.
---
A school goes on a trip with two buses. The new bus is comfortable, and the old one is not. Both have more than enough seats.

`m` pairs of children always quarrel, so they must not sit in the same bus. Fill the buses so that as few children as possible have to take the old one.

## Input

The first line has `n` and `m`. Each of the next `m` lines has two different children who quarrel. Children are numbered from `1` to `n`.

## Output

Print the smallest number of children in the old bus, or `-1` if no plan keeps all quarrelling children apart.

## Limits

- `2 ≤ n ≤ 100,000`
- `1 ≤ m ≤ 200,000`
