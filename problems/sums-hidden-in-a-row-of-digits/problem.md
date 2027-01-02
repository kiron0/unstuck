---
title: Sums hidden in a row of digits
level: medium
topic: backtracking
added: 2027-01-02T14:20:00+06:00
summary: Cut digits into numbers so that each one is the sum of the two before it. In how many ways?
time: 1
memory: 256
samples: 2
notes:
  - The only way is 1, 99, 100, 199. Here 1 + 99 = 100 and 99 + 100 = 199.
  - There is no way. For example, 1, 2, 3 works at first, but after it, there must be a 5.
hints:
  - Suppose you know the first two numbers. What do you know about the third one? And about all others?
  - So how many choices are really there? Each of the first two numbers can end at any place.
  - For a fixed beginning, add the last two numbers and look if the row goes on with exactly this sum. When can you stop? And which numbers are not allowed at all?
quiz:
  options: [dynamic-programming, two-pointers, strings]
  tell: >-
    Only the first two cuts are free, and each later number is forced. So try the beginnings, and give up as soon as a number does not fit.
thinking:
  limits: >-
    There are up to 100 digits. All ways to cut them are far too many. But there are less than 5,000 choices for the first two numbers, and everything else follows from them.
  slow: >-
    Try each place as a cut or no cut, and check all sums at the end.
  pattern: >-
    A choice at the beginning decides the rest. So the search has only two real steps.
  build: >-
    Choose where the first number ends and where the second one ends. Skip numbers that begin with 0 and have more than one digit. Then repeat the following step. Add the last two numbers, write the sum as digits, and look if the row goes on with them. If not, this beginning is wrong. If yes, move on behind the sum. When you are exactly at the end of the row, and there are at least three numbers, count one way.
  corners: >-
    The number 0 is allowed, but 02 is not. The numbers can have up to 50 digits, so use large numbers. There must be at least three numbers, so two numbers alone do not count. Different beginnings can both work, for example with many zeros and other digits.
complexity:
  time: O(n³)
  space: O(n)
  why: There are about n × n beginnings, and each of them reads the row at most once.
method:
  name: Free beginning, forced rest
  spot:
    - A text is cut into pieces
    - Each piece depends on the ones before
    - Only the first choices are free
  steps:
    - Try all ends for the first pieces.
    - Compute the next piece.
    - Compare it with the text.
    - Stop at the first mistake.
  why: >-
    Every good way to cut has a first and a second number, and the search tries each possible pair exactly once. After that, the third number must be their sum, so its digits are known, and so is the place where it ends. The same is true for the fourth number and all others. This means that each beginning leads to at most one good way. If the digits do not fit at some place, no way with this beginning can exist, and it is right to stop. A sum is never written with a zero in front, so the forced numbers are always allowed. Only the first two numbers have to be checked for this.
ways:
  - name: All cuts
    time: O(2ⁿ × n)
    note: Good for testing with about 14 digits.
  - name: Free beginning, forced rest
    time: O(n³)
    note: In practice, nearly all beginnings fail at once.
  - name: Short beginnings only
    time: O(n³)
    note: The third number has at least as many digits as each of the first two. So the longer one of them can have at most half of the digits. This skips many beginnings.
tips:
  - Count the choices that are really free. Often the rest is forced.
  - Compare texts and not numbers if you look for the next piece in a text.
  - Zeros in front are the usual trap when a text is cut into numbers.
twists:
  - change: Each number should be the sum of all numbers before it.
    then: Only the first number is free. The second one is equal to it, and all others are forced.
  - change: Each number should be one more than the number before it.
    then: Then only the first number is free, and the check is the same.
  - change: The sum may be wrong by at most 1.
    then: Then up to three texts are possible at each step, so the search really branches.
practice:
  name: Additive Number
  url: https://leetcode.com/problems/additive-number/
bug:
  hints:
    - In the samples, no digit is a zero in a dangerous place.
    - Try the digits 1023. Which numbers does the broken code accept? Is 02 a number here?
  broken: 'const allowed = (from: number, to: number) => from < to'
  fixed: 'const allowed = (from: number, to: number) => digits[from] !== "0" || to - from === 1'
  why: A number with more than one digit may not begin with 0. The broken line accepts such numbers.
---
Somebody wrote some numbers in a row, but forgot the spaces between them. You only know this about the numbers:

- There were at least three of them.
- From the third number on, each number is the sum of the two numbers just before it.
- No number has a zero in front. So `0` is fine, but `02` is not.

For example, `123` can be cut into 1, 2 and 3.

In how many ways can you cut the digits so that all this is true?

## Input

The only line has the digits without any spaces.

## Output

Print the number of ways.

## Limits

- there are from 1 to 100 digits
