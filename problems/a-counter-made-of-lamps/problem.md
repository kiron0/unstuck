---
title: A counter made of lamps
level: medium
topic: bits
added: 2026-12-30T23:20:00+06:00
summary: A row of lamps shows numbers with only on and off. How many lamps are lit in all numbers from a to b together?
time: 1
memory: 256
samples: 2
notes:
  - The numbers 1, 2 and 4 light one lamp each, 3, 5 and 6 light two each, and 7 lights three. Together, this makes 12.
  - From 0 to 7, there are 12 lit lamps. The numbers 8, 9 and 10 add 1, 2 and 2.
hints:
  - Write the numbers from 0 to 15 below each other with the digits 0 and 1. Do not look at the rows, but at the columns. What do you see?
  - The last column changes with each number, the one before it after two numbers, the next one after four. How many ones are in one full round of a column?
  - For each lamp, count the full rounds first and then what is left. To get the numbers from a to b, count up to b and subtract the count up to a - 1.
quiz:
  options: [dynamic-programming, prefix-sums, number-theory]
  tell: >-
    Each lamp stands for one binary digit and follows its own simple rhythm. You can count each digit alone and add everything up.
thinking:
  limits: >-
    The numbers go up to 100,000,000,000,000, so you can never look at each one. But such a number has only 47 binary digits, and 47 steps are nothing.
  slow: >-
    Go from a to b, and count the ones of each number. This is fine up to a few million numbers.
  pattern: >-
    Change the order of counting. Do not ask how many lamps a number lights, but how many numbers light a certain lamp.
  build: >-
    Look at the first count numbers, from 0 to count - 1. The lamp with the value half is off for half numbers and then on for half numbers, again and again. A full round has 2 × half numbers. So there are count / (2 × half) full rounds, rounded down, and each one gives half lit lamps. In the rest, the first half numbers are off, and only what goes beyond them is on. Add this up for all lamps.
  corners: >-
    If a is 0, nothing has to be subtracted. The numbers from a to b include a, so you must count the numbers below a and not up to a. Shifts in some languages work with 32 bits only, so use multiplication by 2 for large numbers.
complexity:
  time: O(log b)
  space: O(1)
  why: There is one step for each lamp, and the number of lamps is the number of binary digits.
method:
  name: Count each digit alone
  spot:
    - A sum over many numbers in a row
    - The value of one number is a sum over its digits
    - The range is far too long to walk
  steps:
    - Swap the two sums and fix one digit.
    - Find the length of its round.
    - Count full rounds and the rest.
    - Subtract two beginnings to get a range.
  why: >-
    Each lit lamp in the big list belongs to one number and one lamp. You can add up the list row by row or column by column, and the result is the same. For the lamp with the value half, the state depends only on the remainder of the number after dividing by 2 × half. It is on exactly if this remainder is at least half. In a full round, each remainder appears once, so half of them light the lamp. The rest of the list has the remainders from 0 up to its length minus 1, so the lamp is on for everything above the first half ones.
ways:
  - name: Look at each number
    time: O((b - a) × log b)
    note: Good for testing with short ranges.
  - name: Halve the range again and again
    time: O(log b)
    note: Split at the largest power of 2 and handle the rest in the same way. It works, but the parts are easy to mix up.
  - name: Count each lamp alone
    time: O(log b)
    note: One short loop with the same formula for every digit.
tips:
  - When a sum over all numbers looks hard, try to sum over the digits first.
  - Count the numbers from 0 to count - 1. Then a round begins at 0, and no plus or minus one is needed inside the formula.
  - The number of things from a to b is the number below b + 1 minus the number below a. Write it like this, and you never lose the first one.
twists:
  - change: Count how often the digit 7 appears in normal numbers from a to b.
    then: The same rounds have ten parts. For each digit, a full round has 10 × value numbers, and value of them show a 7.
  - change: Find the first b for which at least k lamps were lit in total.
    then: The count only grows with b, so search for b by halving.
  - change: Two neighbouring lamps use more power if both are on. Count these pairs.
    then: For two neighbours, a round has four parts, and both are on only in the last one.
practice:
  name: Counting Bits
  url: https://cses.fi/problemset/task/1146
bug:
  hints:
    - Both samples begin at 0.
    - How many lamps are lit if a and b are both 5?
  broken: 'return lit(b + 1) - lit(a + 1)'
  fixed: 'return lit(b + 1) - lit(a)'
  why: The function counts all numbers below its input. The broken line subtracts the numbers from 0 to a, so the lamps of a itself are missing. This does no harm for a = 0, because 0 lights no lamp.
---
In the hall of a museum, a row of lamps works as a counter. It shows whole numbers in the binary system. The last lamp stands for 1, the lamp before it for 2, the next one for 4 and so on. A number is shown by lighting the lamps that add up to it. For each number, there is only one way.

The counter shows all numbers from `a` to `b`, one after another. For each number, somebody writes down how many lamps are lit. What is the sum of all these notes?

## Input

The first line has `a` and `b`.

## Output

Print the sum of the numbers of lit lamps.

## Limits

- `0 ≤ a ≤ b ≤ 100,000,000,000,000`
