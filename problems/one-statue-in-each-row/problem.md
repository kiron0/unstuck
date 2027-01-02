---
title: One statue in each row
level: hard
topic: network-flow
added: 2027-01-02T11:14:00+06:00
summary: Each statue has its own area, and no two may share a row or a column. How many fit?
time: 1
memory: 256
samples: 2
notes:
  - There are only 2 rows, so at most 2 statues fit. Statue 2 can stand in row 1, and statue 3 in row 2, in another column.
  - Each statue has only one possible square, and both are in the first row.
hints:
  - Forget the columns for a moment. How would you find the most statues that fit into the rows? And now forget the rows. Why can you not just put both answers together?
  - A statue that stands in the garden needs a row and a column at the same time. Draw a way that goes from a row to a statue and on to a column. What does one such way mean?
  - Find as many ways as possible, so that each row, each statue and each column is used at most once. How can you make sure that a statue is used by one way only?
quiz:
  options: [matching, backtracking, greedy]
  tell: >-
    Three kinds of things must be joined, a row, a statue and a column, and each one is used only once. This is a set of separate ways through a network.
thinking:
  limits: >-
    There are up to 100 statues, 100 rows and 100 columns. Each statue can have thousands of squares, so trying places is hopeless. But the network has only about 20,000 links.
  slow: >-
    Go through the statues, and try each free square for each statue, or leave it out.
  pattern: >-
    A square is a row and a column. The area of a statue is a rectangle, so any allowed row fits with any allowed column. This means that both can be chosen on their own.
  build: >-
    Make a start and a goal. Link the start to each row, and each column to the goal. Split each statue into two points with one link between them. Link each allowed row to the first point, and the second point to each allowed column. Every link can be used once. Now search for a way from the start to the goal again and again. After each way, turn all its links around, so that later ways can undo a choice. The number of ways is the answer.
  corners: >-
    The split of each statue is important, because otherwise one statue could be used for two rows. Some statues may not fit at all. There can be fewer statues than rows.
complexity:
  time: O(n × (n × (h + w)))
  space: O(n × (h + w))
  why: There are at most n ways, and each search looks at each link at most once.
method:
  name: Separate ways through split points
  spot:
    - Each choice needs something from two sides
    - Every item can be used only once
    - The two sides can be chosen on their own
  steps:
    - Put the items in the middle.
    - Split each item into two points.
    - Link it to what it can use.
    - Count the separate ways.
  why: >-
    Take any good set of statues. Each one stands in a row and a column, and this gives a way from the start over its row, the statue and its column to the goal. No two of these ways share a row, a statue or a column. The other way round, take any set of ways that share nothing. Each way names a row and a column that are allowed for its statue. Because the area is a rectangle, the square where they cross is allowed too. So the largest set of ways is exactly the largest number of statues. And a largest set of separate ways is found if you search for a way, turn it around, and repeat this until there is no way left. This is the theorem of the largest flow and the smallest cut.
ways:
  - name: Try all squares
    time: far too much
    note: For about 4 statues in a tiny garden. Good for testing.
  - name: One search for each way
    time: O(n² × (h + w))
    note: Simple code, and fast enough here.
  - name: Searches in layers
    time: O(√n × n × (h + w))
    note: Dinic's method finds many ways in each round.
tips:
  - If an item can be used only once, split it into an entry and an exit with one link of size 1.
  - Two conditions on rows and columns can be chosen alone only if the area is a rectangle.
  - Put the item that needs both sides into the middle of the network.
twists:
  - change: Each row can hold two statues, but each column only one.
    then: Give the link from the start to each row the size 2.
  - change: The area of a statue is any set of squares, not a rectangle.
    then: Then this network does not work any more. The question becomes really hard, because three things must fit together at once.
  - change: Each statue has a value, and the total value should be as large as possible.
    then: Use a cheapest flow, where the link inside each statue has minus its value as the price.
practice:
  name: Grid and Tokens
  url: https://atcoder.jp/contests/abc205/tasks/abc205_f
bug:
  hints:
    - In the samples, the number of rows or the single squares stop the count early enough.
    - Try a garden with 2 rows and 2 columns and only one statue that can stand anywhere. How many ways does the broken code find?
  broken: 'const exit = entry'
  fixed: 'const exit = entry + n'
  why: Without two points for each statue, the same statue can be used by more than one way. So the broken code can count it twice.
---
A garden is a grid with `h` rows and `w` columns. You have `n` statues, and each one can stand on one square. But each statue only looks good in its own area, which is a rectangle of squares.

The gardener does not want two statues in the same row, and also not in the same column. You can leave statues out.

How many statues can you put up at most?

## Input

The first line has `h`, `w` and `n`. Then `n` lines follow with `a`, `b`, `c` and `d`. This statue can stand in the rows from `a` to `c` and in the columns from `b` to `d`.

## Output

Print the largest number of statues.

## Limits

- `1 ≤ h, w, n ≤ 100`
- `1 ≤ a ≤ c ≤ h`
- `1 ≤ b ≤ d ≤ w`
