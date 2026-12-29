---
title: Dye in the river
level: medium
topic: trees
added: 2026-12-29T02:16:00+06:00
summary: Dye is poured into a river system, and it all flows down to the sea. Tell how much has passed each bridge.
time: 2
memory: 256
samples: 2
notes:
  - The dye from point 6 flows through 5 and 3 to the sea. Then 5 more litres come from point 4, and they also pass point 3. Nothing ever passes point 2.
  - At first nothing has passed point 2. Later 7 litres are poured in there, and they reach the sea at point 1.
hints:
  - The dye that passes a point comes from this point or from somewhere above it. How can you describe all these points together?
  - Give the points new numbers, so that a point and everything above it get numbers in a row. Then the question becomes a sum over a range.
  - Count how many points lie above each point. Then each point can hand out blocks of numbers to the streams that join there. A Fenwick tree adds up the ranges.
quiz:
  options: [graphs, union-find, dynamic-programming]
  tell: >-
    Every point has exactly one way down, so this is a tree. The question is about a point and all points above it, which is a whole branch.
thinking:
  limits: >-
    200,000 points and 200,000 events. A river can be one long chain. If each litre is followed down to the sea, one event can take 200,000 steps, and all together 40 billion.
  slow: >-
    When dye is poured in, walk down to the sea and add it at each point. A question is then one look. Or do it the other way round, and add up the whole branch for each question. One of the two is always slow.
  pattern: >-
    A branch is scattered over the numbers of the points. But if you number them in the order of a walk through the tree, every branch becomes one block without gaps. Then you have a list with changes and range sums, and that is a problem you know.
  build: >-
    First count the size of every branch. All points flow into smaller numbers, so go from the last point to the second and add each size to the point below. Then hand out places. A point takes the first place of its block, and the streams that join there get the blocks behind it, one after another. Pouring changes one place, and a question adds up one block.
  corners: >-
    The dye that was poured in at the point itself counts too, so the block starts at the point and not behind it. Totals can reach 2 × 10^14. In a long chain, a function that calls itself for each point may run out of space, and the counting loop avoids this.
complexity:
  time: O((n + q) log n)
  space: O(n)
  why: Sizes and places need two loops. Each event takes about 18 steps in the Fenwick tree.
method:
  name: Turn branches into blocks
  spot:
    - Changes at single points of a tree
    - Questions about a point and everything above or below it
    - The shape of the tree stays the same
  steps:
    - Count the size of each branch.
    - Give each point a place, with its whole branch directly behind it.
    - A branch is now the range from its place to its place plus its size, without the last one.
    - Answer the questions with a structure for ranges.
  why: >-
    A point takes one place, and each of its side streams takes a block as large as its own branch. These blocks follow each other without gaps, so all of them together with the point fill exactly one block. This holds for the smallest branches, and so for every larger one that is built out of them.
ways:
  - name: Follow the dye down to the sea
    time: O(n × q)
    note: Fine when no way to the sea is long.
  - name: Read all events first, and use differences
    time: O(n + q)
    note: Only if every question comes after all the pouring.
  - name: Blocks and a Fenwick tree
    time: O((n + q) log n)
    note: Works for any order of events.
tips:
  - If every point is joined to a smaller number, one loop backwards replaces a search through the tree.
  - Decide once whether a range includes its last place, and write it down. Most mistakes come from mixing both.
  - The same numbering works with a segment tree, for example for the largest value in a branch.
twists:
  - change: Dye is poured into a whole branch at once, and you ask for one point
    then: Turn it around. Add at the start of the block, subtract behind its end, and sum up to the point.
  - change: Ask for the total on the way from a point to the sea
    then: Add each value to the whole block of its point. Then a single place holds the total of its way.
  - change: Count the different colours of dye in a branch
    then: With the blocks this is a question about different values in a range, which you can sort by the right end.
practice:
  name: Subtree Queries
  url: https://cses.fi/problemset/task/1137
bug:
  hints:
    - In the samples, nobody asks about a point where dye was poured in directly.
    - A sum over a range is a difference of two totals. Which places belong to the second one?
  broken: answers.push(total(place[point] + size[point] - 1) - total(place[point]))
  fixed: answers.push(total(place[point] + size[point] - 1) - total(place[point] - 1))
  why: The second total must end right before the block. In the broken line it includes the point itself, so the dye that was poured in there is missing.
---
A river system has `n` points. Point `1` is the sea. From every other point, the water flows to exactly one next point, and this one always has a smaller number.

A scientist studies the currents and pours dye into the river. There are `q` events, one after another. Either some litres of dye are poured in at a point, or somebody asks how much dye has passed a point so far. All dye flows down to the sea at once. It passes the point where it is poured in and every point on its way, including the sea.

Answer all questions.

## Input

The first line has `n` and `q`. The second line has `n - 1` numbers, the next point for each of the points `2` to `n`. Each of the next `q` lines is one event. `+ p x` means that `x` litres are poured in at point `p`. `? p` is a question about point `p`.

## Output

Print one line for each question, the number of litres that have passed the point so far.

## Limits

- `2 ≤ n ≤ 200,000`
- `1 ≤ q ≤ 200,000`
- `1 ≤ x ≤ 1,000,000,000`
- There is at least one question
