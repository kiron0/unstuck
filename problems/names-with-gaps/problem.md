---
title: Names with gaps
level: medium
topic: dynamic-programming
added: 2026-12-29T23:17:00+06:00
summary: You remember a file name only in parts, with a star for each gap. Which names in the list fit?
time: 2
memory: 256
samples: 2
notes:
  - The star stands for one letter in cat, and for nothing in at. The name hats has one more letter after at, so it does not fit.
  - The question mark needs exactly one letter, so only the second name fits.
hints:
  - A question mark is easy, because it takes exactly one letter. Why is a star harder? How many letters can it take?
  - Look at the first i letters of the name and the first j signs of the pattern. If you know the answer for all shorter beginnings, how do you find it for these two?
  - If sign j is a star, there are two cases. It takes nothing, so forget the sign. Or it takes the last letter, so forget the letter but keep the star. In all other cases, sign and letter must fit, and both beginnings get shorter by one.
quiz:
  options: [union-find, geometry, heaps]
  tell: >-
    Two texts are compared from the left, and at some places there are several ways to go on. The same pairs of beginnings come up again and again.
thinking:
  limits: >-
    The pattern has up to 1,000 signs, and all names together have up to 5,000 letters. This makes 5 million pairs of beginnings.
  slow: >-
    For each star, try all numbers of letters, and test the rest by recursion. With several stars, the same rest is tested a huge number of times.
  pattern: >-
    Comparing two texts with choices almost always leads to a table over two beginnings. Each field depends only on its neighbours to the left and above.
  build: >-
    Keep one row of the table for the letters so far. Field j says if the first j signs fit all these letters. Before the first letter, only an empty pattern fits, or one that has nothing but stars. For each new letter, build the next row from left to right. For a star, take the field to the left in the new row or the same field in the old row. For all other signs, take the field to the left in the old row, if the sign fits the letter.
  corners: >-
    A star at the beginning can stand for nothing, so the first row is not empty. After the first letter, the empty pattern does not fit any more. Several stars in a row do the same as one. The whole name must fit, so only the last field of the last row counts.
complexity:
  time: O(s × p)
  space: O(p)
  why: Here s is the number of letters in all names, and p is the length of the pattern. Each field takes one step.
method:
  name: A table over two beginnings
  spot:
    - Two texts are compared, and parts can be skipped
    - There are several ways to go on at some signs
    - Only the lengths of the two beginnings matter
  steps:
    - Define a field for each pair of beginnings.
    - Fill in the row for the empty text.
    - Write down all cases for the last sign.
    - Keep only the last row if older ones are not needed.
  why: >-
    Think of any way to fit a name to the pattern, and look at the last sign. A letter or a question mark takes the last letter, so the rest must fit without both. A star takes either no letter, and then the pattern fits without it, or at least one. In the second case, take one letter away from the star, and it still fits. So each possible way ends with one of these cases, and the table covers all of them. A star with many letters is simply a chain of steps in the same column.
ways:
  - name: Recursion without a table
    time: exponential
    note: Short, but a pattern with many stars takes forever.
  - name: A table over two beginnings
    time: O(s × p)
    note: Easy to prove, and easy to change for other rules.
  - name: Go back to the last star
    time: O(s × p)
    note: Read both texts once. If something does not fit, let the last star take one more letter. In practice, this is very fast.
tips:
  - The difference between this star and the star of regular expressions is important. There, it repeats the sign before it.
  - Write the row for the empty name first. Most mistakes are there.
  - Test the pattern with a single star. It must fit each name.
twists:
  - change: A star must stand for at least one letter.
    then: Take the field to the left in the old row in place of the one in the new row.
  - change: Each star stands for at most three letters.
    then: Replace each star by three signs that take one letter or nothing.
  - change: The pattern must only fit some part of the name.
    then: Put a star in front of the pattern and one behind it.
practice:
  name: Wildcard Matching
  url: https://leetcode.com/problems/wildcard-matching/
bug:
  hints:
    - In the samples, no star has to take more than one letter.
    - A star has already taken a letter. Can it take the next one as well?
  broken: 'next[j] = next[j - 1] || row[j - 1]'
  fixed: 'next[j] = next[j - 1] || row[j]'
  why: The broken line uses up the star together with its first letter. But the star must stay in the pattern, so that it can take more letters.
---
You are looking for a file, but you only remember parts of its name. So you write a pattern.

- A small letter stands for itself.
- A `?` stands for exactly one letter.
- A `*` stands for any number of letters, and also for none.

A name fits if the whole pattern describes the whole name. You have a list of `n` names. Which of them fit?

## Input

The first line has the pattern. The second line has `n`. Each of the next `n` lines has one name.

## Output

Print the number of names that fit. On the second line, print their places in the list, from small to large. If no name fits, print only `0`.

## Limits

- the pattern has from `1` to `1,000` signs, each one a letter from `a` to `z`, a `?` or a `*`
- `1 ≤ n ≤ 1,000`
- each name has at least one letter from `a` to `z`, and all names together have at most `5,000` letters
