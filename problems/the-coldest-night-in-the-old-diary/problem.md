---
title: The coldest night in the old diary
level: medium
topic: segment-trees
added: 2026-12-30T13:30:00+06:00
summary: A diary has one temperature for each night. For many stretches of nights, find the coldest one at once.
time: 2
memory: 256
samples: 2
notes:
  - From night 1 to night 4, the coldest night is night 2 with -3. From night 3 to night 5, nights 3 and 5 both have 1, and night 3 comes first. The last question is about a single night.
  - Night 2 and night 4 are equally cold, and night 2 comes first.
hints:
  - The diary never changes. What could you work out once, before the first question, so that each question gets easy?
  - Work out the coldest night for each stretch whose length is 1, 2, 4, 8 and so on. A stretch of 8 nights is made of two stretches of 4 nights that you already know.
  - A question can have any length. But two stretches with the same length from your table can cover it, one from its beginning and one up to its end. It does not matter if they overlap.
quiz:
  options: [union-find, hashing, number-theory]
  tell: >-
    Many questions ask for the smallest value of a range. Usually a tree over the values answers them, and if nothing ever changes, a simple table of ranges is enough.
thinking:
  limits: >-
    There are 200,000 nights and 200,000 questions, so walking through a stretch for each question can take 40,000,000,000 steps. A table with 18 rows of 200,000 entries fits easily.
  slow: >-
    Walk through all nights of each stretch. That is good for a few questions only.
  pattern: >-
    The coldest night of two joined stretches is one of their two coldest nights, even if the stretches overlap. And nothing changes between the questions, so you can prepare as much as you like.
  build: >-
    The first row of the table has each night alone. To get the row for the double length, take the coldest night of the stretch that starts at a night and the one that starts right behind it, and keep the colder one. For a question, take the largest length from the table that is not longer than the stretch. Compare the entry at the first night with the entry that ends at the last night.
  corners: >-
    When two nights are equally cold, the earlier one counts, so keep the left one when they are equal. The second stretch must end exactly at the last night. Temperatures can be below zero. A question can be about one night only.
complexity:
  time: O(n log n + q)
  space: O(n log n)
  why: The table has one row for each power of two up to n, and each entry is made from two others. Each of the q questions needs only two entries.
method:
  name: Table of doubled ranges (sparse table)
  spot:
    - Many questions about ranges
    - The values never change
    - Counting something twice does no harm
  steps:
    - Start with ranges of length 1.
    - Join two neighbours to get the double length.
    - Pick the largest power of two that fits into the question.
    - Join the range at the start and the range at the end.
  why: >-
    Let the question have a length of L, and let P be the largest power of two that is not above L. Then 2 × P is above L, so the first P nights and the last P nights together cover all nights of the stretch, and none outside of it. The coldest night of the stretch lies in at least one of the two parts and is the coldest one there. Nights in both parts are looked at twice, but the smallest of some values stays the same when a value appears twice.
ways:
  - name: Walk through each stretch
    time: O(n × q)
    note: Only for few or short stretches.
  - name: Tree over the nights
    time: O(n + q log n)
    note: Fast enough as well, and the right choice when temperatures can change.
  - name: Table of doubled lengths
    time: O(n log n + q)
    note: Short code, and each question takes two looks.
tips:
  - Store the number of the night in the table, not its temperature. From the number, you get both.
  - Get the power of two from the bits of the length, not from a logarithm with decimals. Rounding can give a wrong row for lengths such as 8 or 64.
  - This table works for smallest, largest, common divisor, AND and OR. It does not work for sums, because the overlap would count twice.
twists:
  - change: You want the sum of each stretch.
    then: The overlap is not allowed any more. Use running totals.
  - change: Temperatures are corrected between the questions.
    then: Too many entries of the table would change. Use a segment tree.
  - change: The diary is a table with rows and columns, and you ask for rectangles.
    then: Double both sides, and join four overlapping rectangles for each question.
practice:
  name: Range Minimum Query (RMQSQ)
  url: https://www.spoj.com/problems/RMQSQ/
bug:
  hints:
    - The last night of a stretch is a night like all others.
    - If the second part has 4 nights and ends at night 9, at which night does it start?
  broken: const night = colder(row[from], row[to - 2 ** level])
  fixed: const night = colder(row[from], row[to - 2 ** level + 1])
  why: In the broken line, the second part starts one night too early, so it ends one night too early too. The last night of the stretch is then never looked at, and sometimes a night before the stretch counts instead. A part with 4 nights that ends at night 9 starts at night 6, not at night 5.
---
In the attic of a mountain hut, somebody finds an old weather diary. For `n` nights in a row, it says how cold it was.

Visitors love to ask about it. Each of them names a first and a last night, for example the nights of a long trip of their grandparents, and wants to know which night was the coldest one in this time.

Answer all their questions.

## Input

The first line has `n` and `q`. The second line has the temperatures of the `n` nights, from night 1 to night `n`. Each of the next `q` lines has two numbers, the first and the last night of a question.

## Output

Print one line for each question, with the number of the coldest night in this stretch and its temperature. If several nights are equally cold, take the earliest one.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ q ≤ 200,000`
- each temperature is a whole number from `-1,000,000` to `1,000,000`
- the first night of a question is never after the last one
