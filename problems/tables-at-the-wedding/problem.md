---
title: Tables at the wedding
level: hard
topic: bitmask-dp
added: 2026-12-30T09:20:00+06:00
summary: Some guests like each other, and some do not. Seat them at any number of tables so that the mood is as good as possible.
time: 2
memory: 256
samples: 2
notes:
  - With all three at one table, the mood is 5 + 4 - 2 = 7. The guests 1 and 3 do not like each other, but both like guest 2.
  - The guests 1 and 2 sit at one table, and the guests 3 and 4 at another one.
hints:
  - Think of the table where the first guest sits. If you decide who else is there, what is left to do?
  - The same task again, only with fewer guests. Does it matter how the others were seated before?
  - It does not. So for each group of guests, compute the best mood once. Try every table for the first guest of the group, and add the best mood of the others.
quiz:
  options: [greedy, shortest-paths, two-pointers]
  tell: >-
    There are only a few guests, but every group of them can be a table. So work with all groups, written as numbers with one bit for each guest.
thinking:
  limits: >-
    There are up to 15 guests. They can be seated in more than a billion ways, but there are only 32,768 groups of guests.
  slow: >-
    Seat one guest after another, at each table that is already used or at a new one, and compute the mood at the end.
  pattern: >-
    A plan is a table and a plan for the rest. For the rest, only the group of guests matters. So there are as many small tasks as there are groups.
  build: >-
    Write a group as a number with a bit for each guest. First compute the mood of a table for each group, from a group with one guest less. Then compute the best mood for each group, from small numbers to large ones. Take the lowest guest of the group, go through all parts of the others, and put this part at the same table. Add the mood of the table and the best mood of those who are left.
  corners: >-
    A guest may sit alone, which gives a mood of 0. So the empty part must be tried too. Always put the lowest guest at the table, or you try each plan many times. The mood of a pair counts once and not twice.
complexity:
  time: O(3^n)
  space: O(2^n)
  why: For each guest, there are three cases in a step. The guest is at the table, is left for later or is not in the group at all. For 15 guests, these are 14 million cases, and a third less with the lowest guest fixed.
method:
  name: Split a set into parts
  spot:
    - At most about 16 items
    - They are divided into any number of groups
    - Each group has a value that depends only on its members
  steps:
    - Compute the value of each possible group.
    - Fix one item, and choose its group.
    - Add the best result for the rest.
    - Go through the sets from small to large.
  why: >-
    In any plan for a set of guests, the lowest guest sits at exactly one table. Without this table, a plan for the others is left. If this plan were not the best one for them, you could exchange it for a better one, and the whole plan would get better. So the best plan consists of some table with the lowest guest and a best plan for the rest. We try all these tables, so we find it. The rest is always a smaller number, so its best mood is already known.
ways:
  - name: Seat one after another
    time: O(number of plans × n)
    note: Good for up to about 9 guests.
  - name: All parts of each group
    time: O(3^n)
    note: A short loop goes through all parts of a set without looking at any other number.
  - name: With the lowest guest fixed
    time: O(3^n)
    note: The same loop, but each plan is tried only once, with its tables in a fixed order.
tips:
  - The loop part = (part - 1) & rest goes through all parts of rest from large to small. Stop after you have handled 0.
  - The numbers 3^15 and 4^15 are 14 million and one billion. So it matters that you only visit real parts.
  - For the mood of a group, take away the lowest guest, and add what this guest thinks of the others.
twists:
  - change: Each table has room for at most four guests.
    then: Use only parts with at most three bits, besides the lowest guest.
  - change: There are exactly k tables.
    then: Keep the best mood for each group and each number of tables. This takes k times as long.
  - change: The guests sit in a row, and each table must be a stretch of this row.
    then: Then no sets are needed. A table over the places is enough, for thousands of guests.
practice:
  name: Grouping
  url: https://atcoder.jp/contests/dp/tasks/dp_u
bug:
  hints:
    - In the samples, nobody has to sit alone.
    - Two guests cannot stand each other. What is the best plan, and which part does the loop need for it?
  broken: 'for (let part = rest; part > 0; part = (part - 1) & rest) {'
  fixed: 'for (let part = rest; part >= 0; part = part ? (part - 1) & rest : -1) {'
  why: The broken loop stops before the empty part. So the lowest guest of a group must always sit with somebody.
---
For a wedding, `n` guests have to be seated. There are more than enough tables, and each one is large enough for everybody. A table can also have a single guest.

For each pair of guests, you know a number. It says how the mood changes if these two sit at the same table. It is positive if they like each other and negative if they do not. If two guests sit at different tables, their number does not count.

The mood of the evening is the sum of the numbers of all pairs at the same table. What is the best possible mood?

## Input

The first line has `n`. Each of the next `n` lines has `n` numbers. Number `j` in line `i` belongs to the guests `i` and `j`.

## Output

Print the best possible mood.

## Limits

- `1 ≤ n ≤ 15`
- all numbers are from `-1,000,000` to `1,000,000`
- the numbers for `i` and `j` and for `j` and `i` are the same, and the numbers for a guest and the same guest are `0`
