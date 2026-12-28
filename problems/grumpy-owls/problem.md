---
title: Grumpy owls
level: medium
topic: backtracking
added: 2026-12-29T01:19:00+06:00
summary: No owl wants to see another one in its row, column or diagonal. Count the ways to give each owl a tree.
time: 2
memory: 256
samples: 2
notes:
  - There are two ways. From top to bottom, the owls sit in columns 2, 4, 1 and 3, or in columns 3, 1, 4 and 2.
  - The owls must sit in different rows and different columns. In a wood of this size, they always see each other.
hints:
  - Can two owls share a row? What does this say about the number of owls in each row?
  - Every row has exactly one owl, so go row by row. When you choose a tree, which trees in the rows below are lost?
  - Remember the taken columns and the taken diagonals. Squares on one diagonal have the same sum of row and column, or the same difference. If a row has no free tree, go back at once.
quiz:
  options: [bitmask-dp, matching, graphs]
  tell: >-
    You must count arrangements, the size is tiny, and a bad start can be noticed early. So place one owl at a time, and turn back as soon as a row has no place left.
thinking:
  limits: >-
    At most 12 rows. To choose 12 of 144 squares gives far more than 10^16 ways. One owl per row still leaves 12^12, about 9 trillion. But most of these fail within the first few rows.
  slow: >-
    Try every way to put one owl into each row and column, and check the diagonals at the end. That is 12! or 479 million orders, and most of them are already lost after the second or third owl.
  pattern: >-
    Check while you build. If two owls in the first three rows see each other, nothing below can repair it, so all these ways can go at once. You only need to know what is blocked in the next row.
  build: >-
    Write a function that places the owl of one row and calls itself for the next row. Keep three sets as bits: the columns, and both kinds of diagonals. In the next row, one kind of diagonal has moved one place to the left, and the other kind one place to the right. So shift their bits by one.
  corners: >-
    A missing tree blocks only its own square. The owls still see each other across it. When you reach the end of the wood, count one way. With `n = 1`, the answer is `1` or `0`, depending on the only square. For 2 and 3 rows there is never a way.
complexity:
  time: O(n!) at most
  space: O(n)
  why: Each row has fewer free columns than the one before. In truth the diagonals cut much more, and a full wood with 12 rows needs only about 860,000 calls.
method:
  name: Place, go on, take back
  spot:
    - You count or list arrangements
    - The size is very small
    - A wrong start can be noticed long before the end
  steps:
    - Choose an order in which every step fills one place, like row by row.
    - Keep what is blocked in a form that you can read in one step.
    - For each free choice, mark it and go on with the next place.
    - Take the mark back before you try the next choice.
  why: >-
    Every good arrangement has one owl in each row, so it is found by choosing its trees from top to bottom, and only in this one way. No choice on this way is blocked, so it is never cut. And whatever reaches the end was checked against all owls above. So each arrangement is counted exactly once.
ways:
  - name: All orders of the columns
    time: O(n! × n)
    note: Checks too late. Fine up to 9 rows.
  - name: Row by row, with a look at all owls above
    time: O(n! × n) at most
    note: Much faster in practice, because it stops early.
  - name: Row by row, with marked columns and diagonals
    time: O(n!) at most
    note: One look for each square. Do not forget to take the marks back.
  - name: Row by row with bits
    time: O(n!) at most
    note: Finds all free trees of a row at once, and there is nothing to take back.
tips:
  - Hand new values to the next call in place of changing shared ones. Then you never forget to undo.
  - The lowest set bit of a number is `free & -free`. With it you visit only the free places.
  - Count the calls of your function. The number shows at once whether your cuts work.
twists:
  - change: Find only one way, for a very large wood
    then: Start with a random order and swap two columns as long as this removes conflicts. For a full wood there is even a simple pattern.
  - change: Diagonals do not matter
    then: Now only the set of taken columns counts, so a table over sets is enough. That is bitmask DP.
  - change: The wood is full, and only the count matters
    then: Use the mirror. Count the ways with the first owl on the left half, and double them. If the size is odd, the middle column counts only once.
practice:
  name: Chessboard and Queens
  url: https://cses.fi/problemset/task/1624
bug:
  hints:
    - In the samples, the free trees are few. Try a full wood with 5 rows.
    - An owl blocks its two diagonals in every row below. Look at how each set is handed on.
  broken: count += place(row + 1, columns | tree, (left | tree) << 1, tree >> 1)
  fixed: count += place(row + 1, columns | tree, (left | tree) << 1, (right | tree) >> 1)
  why: The broken line forgets the older owls on one kind of diagonal. Only the owl directly above still blocks it, so owls that are two or more rows apart can see each other.
---
A small wood is a square with `n` rows and `n` columns. Most squares have a tree. `n` owls live there, and each one needs a tree of its own for the day.

These owls are grumpy. An owl cannot sleep if another owl sits in the same row, in the same column or on the same diagonal, no matter how far away and no matter what is in between.

Count the ways to choose `n` trees so that all owls can sleep. The owls all look the same, so only the chosen trees count.

## Input

The first line has `n`. Each of the next `n` lines has `n` characters. A `T` is a square with a tree, and a `.` is a square without one.

## Output

Print the number of ways.

## Limits

- `1 ≤ n ≤ 12`
