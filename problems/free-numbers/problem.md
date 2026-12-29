---
title: Free numbers
level: easy
topic: hashing
added: 2026-12-29T14:17:00+06:00
summary: A club gives each new member the smallest number that is still free. Which numbers do the next members get?
time: 2
memory: 256
samples: 2
notes:
  - The numbers 1 and 2 are taken. The number 3 is the smallest free one.
  - The free numbers are 2, 4, 5 and so on.
hints:
  - Which numbers can be an answer at all? Look at the case in which the first n numbers are all taken.
  - The answers never go beyond n + k. So all larger numbers in the list, and also those below 1, do not matter.
  - Make a row with n + k places and mark each number of the list that lies in it. Then go through the row from 1 and collect the first k places without a mark.
quiz:
  options: [backtracking, graphs, games]
  tell: >-
    The only question about a number is whether it is in the list, and this question comes again and again.
thinking:
  limits: >-
    The list has up to 200,000 numbers, and they can be as large as a billion or below zero. So you can read the list a few times, but a row for all possible numbers would be too long.
  slow: >-
    Start with 1, and search the whole list for each number. With 200,000 taken numbers in a row, this takes 40 billion steps.
  pattern: >-
    n numbers can block at most n places. So among the first n + k places, at least k are free. This makes the row short enough, and one mark for each place answers the question at once.
  build: >-
    Set last = n + k, and make a row of marks with this length. Go through the list. If a number lies between 1 and last, mark it. Then walk from 1 upwards, and write down each place without a mark, until you have k of them.
  corners: >-
    The same number can be in the list several times, which changes nothing. Numbers below 1 and very large numbers must not be used as places. If the list has exactly 1 to n, all answers lie behind n.
complexity:
  time: O(n + k)
  space: O(n + k)
  why: The list is read once, and the row is walked once.
method:
  name: Marks for a short range
  spot:
    - The smallest number that is missing
    - The question is only whether a value is there
    - The values are huge, but the answer must be small
  steps:
    - Find out how large the answer can be at most.
    - Make a mark for each value in this range.
    - Ignore all other values.
    - Walk through the marks from the beginning.
  why: >-
    Each number in the list marks at most one place. So at most n of the first n + k places are marked, and at least k stay free. The k smallest free numbers therefore all lie in the row. The walk goes from small to large, so it finds them in the right order.
ways:
  - name: Search the list for each number
    time: O(n × (n + k))
    note: No extra memory, but slow.
  - name: Sort the list first
    time: O(n log n + k)
    note: Then walk through the list and the numbers together. Take care with equal numbers.
  - name: A set of all numbers
    time: O(n + k)
    note: As short as marks, and it needs no limit. It uses more memory.
  - name: Marks for a short range
    time: O(n + k)
    note: The fastest one.
tips:
  - Before you choose a data structure, ask how large the answer can be. Here this makes the problem small.
  - Check the range before you use a value as a place. In C++, a place below 0 breaks the program without a clear message.
  - Try the list 1, 2, 3 by hand. Then the answer lies outside the list, and many wrong programs fail.
twists:
  - change: You need only one free number, and you must not use extra memory.
    then: Use the list itself as the row. Swap each number to its own place, and then look for the first place with a wrong number.
  - change: Members also leave, and their numbers become free again.
    then: Keep all free numbers up to the largest one in a heap, with the smallest one on top.
  - change: The list is sorted, and all numbers from 1 to n except one are there once.
    then: Search with halves for the first place where the number is too large.
practice:
  name: First Missing Positive
  url: https://leetcode.com/problems/first-missing-positive/
bug:
  hints:
    - In the samples, all answers are at most n + 1.
    - The list is 1, 2, 3, and three new members come. Which numbers do they get?
  broken: 'const last = n + 1'
  fixed: 'const last = n + k'
  why: The broken line makes a row that is long enough for only one new member. If there are too few gaps in the list, the others get no number.
---
Each member of a club has a number. New members always get the smallest number from `1` on that nobody has yet.

The club has an old list with `n` numbers of its members. The list was typed by hand, so it has some strange entries. Some numbers appear more than once, and some are zero or negative. A number counts as taken if it is in the list.

Today, `k` new members come, one after another. Which numbers do they get?

## Input

The first line has `n` and `k`. The second line has the `n` numbers of the list.

## Output

Print the `k` new numbers on one line, in the order in which they are given.

## Limits

- `1 ≤ n, k ≤ 200,000`
- each number in the list is from `-1,000,000,000` to `1,000,000,000`
