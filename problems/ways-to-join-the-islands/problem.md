---
title: Ways to join the islands
level: hard
topic: graphs
added: 2026-12-31T14:24:00+06:00
summary: In how many ways can you choose bridges so that all islands are joined and no bridge is wasted?
time: 2
memory: 256
samples: 2
notes:
  - You need 3 of the 5 bridges. There are 10 ways to choose 3 of them, but in 2 of these, the 3 bridges form a circle and leave one island alone.
  - No bridge leads from the first two islands to the others.
hints:
  - For a single bridge, each choice either uses it or not. If you count both cases, you get a right answer, but how long does this take?
  - It doubles with each bridge. But these two rules look like the rules for a determinant, the number that belongs to a square table. Can you make a table from the islands and bridges?
  - Write the number of bridges of each island on the diagonal, and subtract 1 at (a, b) and at (b, a) for each bridge. Cross out the last row and column. The determinant of the rest is the answer. Compute it by making zeros below the diagonal.
quiz:
  options: [union-find, dynamic-programming, number-theory]
  tell: >-
    Finding one network is easy, but here all of them are counted, and there is no price that picks one. For this, there is a famous formula with a table.
thinking:
  limits: >-
    There are up to 200 islands and 20,000 bridges. The answer can have hundreds of digits, so you cannot count one by one. A method with about n × n × n steps does 8,000,000 steps, which is fine.
  slow: >-
    Go through all sets with n - 1 bridges, and check with union-find if they join all islands. This works for up to about 18 bridges.
  pattern: >-
    Counting trees in a network is a solved problem. The matrix tree theorem, found by Kirchhoff, says that the answer is a determinant. So the work is to build a table, and to compute its determinant with remainders.
  build: >-
    Start with a table of zeros, with a row and a column for each island. For each bridge between a and b, add 1 at (a, a) and at (b, b), and subtract 1 at (a, b) and at (b, a). Leave out the last row and the last column. Then go from left to right. Take a row with a number that is not 0 in this column, and subtract multiples of it from the rows below, until they have a 0 there. The answer is the product of the numbers on the diagonal.
  corners: >-
    Two bridges between the same islands are different, so subtract 1 for each of them. If a column has only zeros left, the islands cannot be joined, and the answer is 0. If you swap two rows, the sign of the result changes. Products of two remainders have up to 18 digits, too many for a double, so multiply in two parts or use large integers.
complexity:
  time: O(n³ + m)
  space: O(n²)
  why: For each of the n - 1 columns, up to n rows are changed, and each change goes over up to n numbers.
method:
  name: Count trees with a determinant (Kirchhoff)
  spot:
    - All ways to join everything without a circle are counted
    - No prices, only the number of ways
    - A few hundred points at most
  steps:
    - Links of each point on the diagonal.
    - Minus 1 for each link between two points.
    - Cross out one row and its column.
    - Compute the determinant with remainders.
  why: >-
    Give each bridge a direction, and write a table with a row for each island but the last, and a column for each bridge. Put 1 where the bridge starts, and -1 where it ends. If you multiply this table by its mirrored version, you get exactly the table from above. A rule by Cauchy and Binet says that the determinant of such a product is a sum over all choices of n - 1 columns, with the square of the determinant of the chosen part. If the chosen bridges contain a circle, their columns add up to zero with the right signs, and the part gives 0. If they form a tree, you can take off its ends one by one, and only 1 or -1 remains, with the square 1. So each tree adds exactly 1.
ways:
  - name: Check all sets of n - 1 bridges
    time: O(2^m × n)
    note: Only for tiny networks. Good for testing.
  - name: With and without each bridge
    time: O(2^m)
    note: The ways without the bridge, plus the ways with both ends melted into one island. A nice rule for small examples on paper.
  - name: Determinant with remainders
    time: O(n³)
    note: Works for hundreds of islands, and the number of bridges hardly matters.
tips:
  - Test with the full network, where each pair of islands has one bridge. The answer must be n to the power of n - 2.
  - Do not divide. Multiply by the inverse, which is a to the power of p - 2 for a prime p.
  - The answer is the same for each row and column that you cross out, as long as they belong to the same island. This is a good check for your code.
twists:
  - change: Some bridges must be used.
    then: Melt the two ends of each such bridge into one island. If this gives a circle, the answer is 0.
  - change: Each bridge has a number of colours, and you count coloured networks.
    then: Add and subtract the number of colours in place of 1.
  - change: You want the number of cheapest networks.
    then: Go through the prices from low to high. For each price, count the ways inside each group that is newly joined, and multiply.
practice:
  name: Highways
  url: https://www.spoj.com/problems/HIGH/
bug:
  hints:
    - In the samples, there is at most one bridge between two islands.
    - What is in the table at (1, 2) if there are two bridges between the islands 1 and 2?
  broken: 'table[from][to] = mod - 1'
  fixed: 'table[from][to] = (table[from][to] + mod - 1) % mod'
  why: The broken line writes -1 only once, whatever the number of bridges between the two islands is. Each bridge must count.
---
There are `n` islands and plans for `m` bridges. Each bridge would join two of the islands.

The council wants to build only as many bridges as needed. You must be able to walk from each island to every other one, but if any one of the chosen bridges was left out, this would not be possible any more.

In how many ways can the council choose the bridges? Two choices are different if some bridge is in one of them but not in the other. There can be several plans for bridges between the same two islands, and they count as different bridges.

## Input

The first line has `n` and `m`. Each of the next `m` lines has two numbers `a` and `b`, the islands at the two ends of a bridge.

## Output

Print the number of ways. It can be huge, so print its remainder when you divide it by `1,000,000,007`. If there is no way to join all islands, print `0`.

## Limits

- `2 ≤ n ≤ 200`
- `1 ≤ m ≤ 20,000`
- `1 ≤ a, b ≤ n`, and `a` and `b` are different
