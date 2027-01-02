---
title: A seat beside your favourite
level: hard
topic: graphs
added: 2027-01-02T10:20:00+06:00
summary: Everybody wants to sit beside one favourite person at a round table. Invite as many as you can.
time: 1
memory: 256
samples: 2
notes:
  - The guests 1 and 2 like each other. Guest 3 sits on the other side of guest 1, and guest 4 on the other side of guest 3. Guest 5 also needs a seat beside guest 1, but both seats there are taken.
  - The guests 1, 2 and 3 fill the whole table. Guest 4 has no seat beside guest 1, because there are already guests on both sides.
hints:
  - Draw an arrow from each guest to their favourite. Each guest has exactly one arrow. What does each connected part of this picture look like?
  - Suppose that a ring of arrows has at least 3 guests. Who can sit at the table with them? And what is special if two guests like each other?
  - If two guests like each other, a row of fans can sit on both sides. How many such rows with a pair in the middle fit at one table?
quiz:
  options: [trees, union-find, greedy]
  tell: >-
    Each guest has one arrow to another guest. In such a picture, every part has exactly one ring, and the rest are chains that lead into it.
thinking:
  limits: >-
    There are up to 200,000 guests. So trying seats is hopeless, and each arrow should be followed only a few times.
  slow: >-
    Try each group of guests and each order around the table, and check the neighbours.
  pattern: >-
    With one arrow for each point, there are only rings and chains that end in a ring. Both are easy to measure.
  build: >-
    Count for each guest how many others like them. Take away guests whom nobody likes, one after the other, and pass their longest chain on to their favourite. In the end, only the rings are left. If a ring has 3 or more guests, its size is a possible answer, and nobody else fits in. If a ring has 2 guests, take the longest chain to each of them. All these groups can sit at the same table side by side, so add them all up. The answer is the larger one of the largest ring and this sum.
  corners: >-
    A ring of 2 is different from longer rings, because both guests still have a free side. A chain counts its guests, and the guest in the ring is counted once. Many pairs can sit together, but a ring of 3 or more cannot be joined with anything.
complexity:
  time: O(n)
  space: O(n)
  why: Each guest is taken away once or is in exactly one ring.
method:
  name: Peel the chains, then measure the rings
  spot:
    - Each item points to exactly one other item
    - Rings and chains behave differently
    - Long chains are wanted
  steps:
    - Count the arrows that come in.
    - Peel from the ends, and keep the longest chain.
    - Measure each ring.
    - Add up the pairs, and compare with the largest ring.
  why: >-
    At the table, each guest sits beside their favourite. So if you follow the arrows from any invited guest, you always stay at the table and come to a ring. In a ring with 3 or more guests, each one sits between the guest they like and the guest who likes them. So both sides are taken, and the ring closes around the whole table. In a ring with 2 guests, both have one side left. There, a fan can sit, then a fan of this fan, and so on. This is one chain on each side, and the longest ones are best. At both ends of such a row, nobody needs the seat outside. So rows can be put side by side, and all rows from all pairs fit together. There are no other ways to sit, so the best answer is one of these two.
ways:
  - name: All orders
    time: O(n × n!)
    note: For up to about 7 guests. Good for testing.
  - name: Peel and measure
    time: O(n)
    note: A list of guests whom nobody likes any more is enough.
  - name: Search backwards from each pair
    time: O(n)
    note: For the pairs, walk against the arrows and measure the depth. The rings are found with time marks.
tips:
  - If each item points to one item, think of rings with chains that lead into them.
  - Peel from the ends first. What stays is exactly the rings.
  - Look at rings with 2 items on their own. They often behave differently.
twists:
  - change: There are many round tables.
    then: Then all rings can be used at the same time, each one at its own table. The rows of the pairs still count too.
  - change: The seats are in a straight row.
    then: A ring of 3 or more is impossible, because the ends do not meet. Only the pairs with their chains are left.
  - change: Print the seats too.
    then: Keep for each guest which fan has the longest chain, and follow these notes outwards from each pair.
practice:
  name: Maximum Employees to Be Invited to a Meeting
  url: https://leetcode.com/problems/maximum-employees-to-be-invited-to-a-meeting/
bug:
  hints:
    - In the samples, there is at most one pair of guests who like each other.
    - Try four guests, where 1 and 2 like each other, and also 3 and 4. Can all of them come?
  broken: 'if (ring === 2) pairs = Math.max(pairs, chain[guest] + chain[favourite[guest]])'
  fixed: 'if (ring === 2) pairs += chain[guest] + chain[favourite[guest]]'
  why: Groups around different pairs can sit at the same table. The broken line keeps only the largest group.
---
You plan a dinner at one big round table. There are `n` people whom you could invite. Each of them has exactly one favourite person among the others.

A person only comes if they can sit directly beside their favourite. You choose whom to invite, and you choose the seats. The table has exactly as many seats as there are guests. So there are no empty seats, and the last guest sits beside the first one.

How many people can you invite at most?

## Input

The first line has `n`. The second line has `n` numbers. Number `i` is the favourite of person `i`.

## Output

Print the largest number of guests.

## Limits

- `2 ≤ n ≤ 200,000`
- nobody is their own favourite
