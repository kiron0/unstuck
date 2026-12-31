---
title: Arrows on the stones
level: hard
topic: graphs
added: 2026-12-31T21:23:00+06:00
summary: Each stone has an arrow to one other stone. How many jumps does it take from one stone to another, if it works at all?
time: 3
memory: 256
samples: 2
notes:
  - From stone 1, the jumps lead to 2, 3, 4 and then around 2, 3 and 4 again. So it takes 3 jumps to stone 4, and stone 5 is never reached. From 5, you go to 3 and 4.
  - You are there already, so no jump is needed.
hints:
  - Draw the stones and follow the arrows. Every walk ends in a ring. What does the part before the ring look like?
  - Look at two cases for the goal. If it is on a ring, how do you count the jumps? If it is not on a ring, how deep is it, and how deep is the start?
  - Note for each stone its depth, which is the number of jumps to the ring, and where it enters the ring. For a goal on the ring, add the depth of the start and the way along the ring. For a goal in front of the ring, the number of jumps can only be the difference of the depths. So jump this far with a table of doubled jumps, and look where you are.
quiz:
  options: [shortest-paths, trees, fast-powers]
  tell: >-
    With exactly one arrow for each stone, there are only rings with trees that lead into them. Depth, ring and position answer nearly everything about such a network.
thinking:
  limits: >-
    There are up to 200,000 stones and 200,000 questions, and one walk can have 200,000 jumps. So you cannot walk for each question. Preparing some notes for each stone and answering each question in about 18 steps is fine.
  slow: >-
    For each question, start at the first stone and jump until you reach the goal or have made n jumps.
  pattern: >-
    From each stone, there is only one way. So the question is not which way is the shortest, but only if and when the goal is on this way. Behind a goal outside of the ring, everything is a tree, and depth tells the time. On the ring, positions tell the time.
  build: >-
    Count how many arrows come in at each stone. Take away stones without any, again and again. What is left are the rings. Walk around each ring once, and give each stone its ring, its place and the length of the ring. Go backwards through the stones that were taken away. Each one is one deeper than the stone of its arrow, and it enters the same ring at the same stone. In addition, build a table with 1, 2, 4, 8 and so on jumps from each stone.
  corners: >-
    A stone can point to itself, and then it is a ring of length 1. On the ring, the goal can be before the entry, and then you go around, so add the length before you take the remainder. If the goal is outside of the ring and not less deep than the start, the answer is 0 or -1. Stones of different rings never meet.
complexity:
  time: O((n + q) × log n)
  space: O(n × log n)
  why: The table of doubled jumps has about 18 rows. Each question uses at most 18 of them, and everything else takes one step for each stone.
method:
  name: Rings with trees, depth and place
  spot:
    - Each place has exactly one next place
    - Many questions about pairs of places
    - Walks can be very long
  steps:
    - Peel off places that nobody points to.
    - Number the rings that are left.
    - Give all others a depth and an entry.
    - Answer with places on the ring or with a long jump.
  why: >-
    On a ring, each stone gets an arrow from another stone of the ring, so it is never taken away. A stone that is not on a ring has only finitely many stones that lead to it, and these are taken away first, so its turn comes too. So exactly the rings are left. Now take a goal on a ring. If the start leads to this ring, it first needs its depth to get to the entry, and then the way along the ring. This is the first visit of the goal, because before the entry, no stone of the ring is visited. For a goal outside of the ring, each jump makes the depth smaller by one. So the only possible moment is when the depth of the walk is the depth of the goal. It is enough to look at this one moment.
ways:
  - name: Walk for each question
    time: O(n × q)
    note: Follow the arrows. Good for testing.
  - name: Only doubled jumps
    time: O((n + q) × log n)
    note: For a goal in front of the ring, it needs the depth. For a goal on the ring, compare the numbers of jumps after which both reach a fixed stone of the ring.
  - name: Entry and exit times in the trees
    time: O(n + q)
    note: Walk through the trees once, and check if the start is in the branch of the goal. This replaces the table, and it is faster, but there is more to write.
  - name: Notes and a table
    time: O((n + q) × log n)
    note: Two cases, and each one is a short formula.
tips:
  - Networks with one arrow for each place appear in many disguises, for example "each one gives to the next" or "apply this rule again and again".
  - The order in which places are peeled off is useful later. Backwards, each place comes after the one that it points to.
  - If time is fixed by something like depth, you do not have to search for the moment. You only check it.
twists:
  - change: You want the number of stones from which a certain stone can be reached.
    then: Pass counts along the arrows while you peel. On a ring, each stone gets the sum over the whole ring.
  - change: Two frogs start on different stones and jump at the same time. When do they meet for the first time?
    then: Bring both to the ring first. Outside of the ring, use the lowest common ancestor. On the ring, they meet only if they are on the same stone.
  - change: Each jump costs something.
    then: Store sums of costs in the table and along the rings.
practice:
  name: Planets Queries II
  url: https://cses.fi/problemset/task/1160
bug:
  hints:
    - In the samples, no walk has to pass the start of the numbers on the ring.
    - The arrows go from 1 to 2, to 3 and back to 1. How many jumps are there from 3 to 1? What do the places on the ring say?
  broken: 'return depth[a] + ((place[b] - place[entry[a]]) % rings[ring[b]])'
  fixed: 'return depth[a] + ((place[b] - place[entry[a]] + rings[ring[b]]) % rings[ring[b]])'
  why: If the goal has a smaller place than the entry, the difference is negative, and in TypeScript its remainder stays negative. Adding the length of the ring first gives the way around.
---
In a shallow lake, there are `n` stones with the numbers from `1` to `n`. An arrow is painted on each stone. It shows the stone to which you jump next. An arrow can also point to its own stone.

You follow the arrows, one jump after another.

There are `q` questions. If you start on stone `a`, after how many jumps do you stand on stone `b` for the first time? If `a` and `b` are the same, no jump is needed.

## Input

The first line has `n` and `q`. The second line has `n` numbers. The number at place `i` is the stone to which the arrow on stone `i` points. Each of the next `q` lines has `a` and `b`.

## Output

For each question, print the number of jumps on its own line, or `-1` if you never get to stone `b`.

## Limits

- `1 ≤ n, q ≤ 200,000`
- `1 ≤ a, b ≤ n`
