---
title: Lab partners
level: hard
topic: bitmask-dp
added: 2026-12-28T15:00:00+06:00
summary: Split up to 16 students into pairs so that the whole class argues as little as possible.
time: 2
memory: 256
samples: 2
notes:
  - There are only two students, so they work together.
  - Student 1 works with 4 and student 2 with 3, which costs 2 + 1 = 3.
hints:
  - Sixteen is a strangely small number. What can you afford to list when `n` is at most 16?
  - The best way to pair the remaining students does not depend on how the others were paired. It depends only on who is left.
  - Store the best cost for every set of paired students, with one bit per student. From each set, take the first free student and try every free partner.
quiz:
  options: [greedy, dynamic-programming, union-find]
  tell: >-
    There are at most 16 students, and what matters is only who is already taken. A small limit and a set as the state mean a bitmask.
thinking:
  limits: >-
    `n ≤ 16` is the biggest clue. There are `2^16 = 65,536` sets of students, which is tiny. A limit this small says that the intended solution is exponential in `n`.
  slow: >-
    List every way to form pairs. For 16 students there are about two million, which still runs. But the same group of remaining students is solved again and again, and the count explodes soon after.
  pattern: >-
    Two different histories that used the same students leave the same problem behind. So the set of used students is a complete summary. A set of 16 things fits into one integer.
  build: >-
    Let `best[mask]` be the lowest cost to pair exactly the students in `mask`. From each reachable mask, pick the first free student. That student needs a partner anyway, so try all free ones. Fixing the first student avoids counting the same pairs in a different order.
  corners: >-
    Masks with an odd number of students are never reached, so skip them. Several pairings lead to the same mask, so keep the smallest and never just the last one. Going up in number order is safe, because adding students only makes the mask larger.
complexity:
  time: O(2ⁿ × n)
  space: O(2ⁿ)
  why: For each set of students, there are at most n partners to try.
practice:
  name: Kefa and Dishes
  url: https://codeforces.com/problemset/problem/580/D
  rating: 1800
bug:
  hints:
    - The samples are small. With four students or more, how many ways lead to the same set?
    - What happens when a worse pairing arrives after a better one?
  broken: best[next] = cost
  fixed: best[next] = Math.min(best[next], cost)
  why: Many pairings lead to the same set of students. Without `Math.min`, the last one wins, not the cheapest one.
---
A class has `n` students, and `n` is even. For the lab, everyone works in a pair. The teacher knows how much any two students argue when they work together.

Pair up all the students so that the total amount of arguing is as small as possible.

## Input

The first line has `n`. Each of the next `n` lines has `n` numbers. Number `j` on line `i` tells how much students `i` and `j` argue. The table is symmetric, with zeros on the diagonal.

## Output

Print the smallest total.

## Limits

- `2 ≤ n ≤ 16`, and `n` is even
- Every number is between `0` and `1,000`
