---
title: A path of straight and corner stones
level: medium
topic: fast-powers
added: 2027-01-02T16:14:00+06:00
summary: Fill a path of width 2 with straight and corner stones. In how many ways, for a huge length?
time: 1
memory: 256
samples: 2
notes:
  - With straight stones alone, there are 3 ways. Two corner stones fill the path together in 2 more ways.
  - Only one straight stone fits, and it lies across the path.
hints:
  - Think about the last place where you could cut the path straight without cutting a stone. What can the piece behind this cut look like?
  - A piece without a cut inside can have length 1, 2, 3 or any longer length. How many such pieces are there for each length?
  - Write down the sum for length n and for length n - 1, and subtract them. How many earlier numbers do you need then? And how can you jump over many steps at once?
quiz:
  options: [dynamic-programming, number-theory, bitmask-dp]
  tell: >-
    The number of ways follows from a few earlier numbers by a fixed rule, but the length is far too large to go step by step.
thinking:
  limits: >-
    The path can be 1,000,000,000,000,000,000 long. No loop can go so far. But a rule that is the same in each step can be doubled again and again, and 60 doublings are enough.
  slow: >-
    Compute the number of ways for each length, from short to long, with a rule that uses the last three numbers.
  pattern: >-
    Each new number is a fixed mix of the three numbers before it. Such a step can be written as a table, and many steps are a power of the table.
  build: >-
    Call f(n) the number of ways for length n. Cut off the last piece that has no straight cut inside. There is 1 such piece of length 1, which is a stone across the path. There is 1 of length 2, with two stones along the path. For each length from 3 on, there are 2, with a corner stone at both ends and straight stones between. So f(n) = f(n-1) + f(n-2) + 2 × (f(n-3) + f(n-4) + ... + f(0)). Subtract the same line for n - 1, and you get f(n) = 2 × f(n-1) + f(n-3). Write this as a table with 3 rows. Raise it to the power n - 2 by squaring, and use it on the numbers 2, 1 and 1 for the lengths 2, 1 and 0.
  corners: >-
    Lengths 1 and 2 need no step at all. The long pieces are easy to forget, and you see them only from length 4 on. Take the remainder after each multiplication, and use a type that can hold the products.
complexity:
  time: O(log(n))
  space: O(1)
  why: The length is halved in each round, and a round multiplies tables with 3 rows and 3 columns.
method:
  name: Short rule, then powers of a table
  spot:
    - Count fillings of a narrow strip
    - The length is gigantic
    - The same rule holds in each step
  steps:
    - List all pieces without a cut inside.
    - Write the sum, and subtract two neighbours.
    - Put the rule into a small table.
    - Raise the table to a power by squaring.
  why: >-
    Each filled path has a last straight cut before its end, maybe at the very beginning. Behind this cut, there is exactly one piece without a cut inside, and in front of it, there is any filling of a shorter path. So adding over all last pieces counts each filling once. Why are there 2 pieces for each length from 3 on? Such a piece cannot begin with a stone across, or with two stones side by side, because then there would be a cut. So it begins with a corner stone, which can lie in 2 ways. After it, one row is one square longer than the other one. From there, either a straight stone goes into the shorter row, and the situation is the same with the rows changed, or a corner stone ends the piece. So everything after the first stone is fixed by the length. The rule uses only the last three numbers, so one step is the same table each time. Doing n - 2 steps is the same as using the table to the power n - 2.
ways:
  - name: Lay stones one by one
    time: O(number of ways)
    note: Good for testing with lengths up to about 12.
  - name: The short rule in a loop
    time: O(n)
    note: Fine for lengths up to about 10,000,000.
  - name: Powers of a table
    time: O(log(n))
    note: Works for gigantic lengths.
tips:
  - If a sum goes over all earlier numbers, subtract the sum of the step before. It often becomes very short.
  - Check a rule by hand for one more case than you used to find it.
  - A rule that uses the last k numbers becomes a table with k rows.
twists:
  - change: There are no corner stones.
    then: Then only the first two pieces are left. The numbers become 1, 2, 3, 5, 8, which are the Fibonacci numbers.
  - change: The path is 3 squares wide.
    then: Describe the shape of the front edge. There are more shapes now, so the table gets larger, but the method stays.
  - change: There are single stones of one square too.
    then: List the situations of the front edge again. The rule becomes longer, and a table still works.
practice:
  name: Domino and Tromino Tiling
  url: https://leetcode.com/problems/domino-and-tromino-tiling/
bug:
  hints:
    - In the samples, the path is at most 3 squares long.
    - Draw all ways for length 4. Is there a piece that has a corner stone at both ends and a straight stone between them?
  broken: 'const step = [[1n, 1n, 2n], [1n, 0n, 0n], [0n, 1n, 0n]]'
  fixed: 'const step = [[2n, 0n, 1n], [1n, 0n, 0n], [0n, 1n, 0n]]'
  why: The broken table knows only the pieces of length 1, 2 and 3. Two corner stones with straight stones between them make longer pieces, and these are missing.
---
A garden path is `2` squares wide and `n` squares long. You have two kinds of stones, and as many as you like of each kind:

- A straight stone covers two squares that are side by side.
- A corner stone covers three squares in the shape of the letter L.

You can turn all stones in any direction. The whole path must be covered, and no stone may lie on another one or reach over the edge.

In how many different ways can you do this? Ways that are mirrored or turned count as different. The number can be very large, so print its remainder after dividing by 1,000,000,007.

## Input

One line with `n`.

## Output

Print the number of ways, as a remainder after dividing by 1,000,000,007.

## Limits

- `1 ≤ n ≤ 1,000,000,000,000,000,000`
