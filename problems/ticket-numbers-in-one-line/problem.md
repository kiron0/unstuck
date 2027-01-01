---
title: Ticket numbers in one line
level: hard
topic: fast-powers
added: 2027-01-02T04:16:00+06:00
summary: Numbers with equal steps are written one after another without spaces. What is the remainder of the result?
time: 1
memory: 256
samples: 2
notes:
  - The long number is 891011. It is 8,910 × 100 + 11, and the remainder is 891011 - 9 × 97,531 = 13,232.
  - The long number is 121722273237. It is 5 more than a multiple of 7.
hints:
  - How does the remainder change when one more number is written at the end? First think of numbers that all have two digits.
  - One step turns the pair of "remainder so far" and "next number" into a new pair, always in the same way. How can you do two steps at once? And four?
  - Put the numbers into groups with the same number of digits. There are at most 18 groups. For each one, find out how many numbers it has, and do all of its steps with doubling.
quiz:
  options: [number-theory, strings, dynamic-programming]
  tell: >-
    The same simple step is repeated up to 1,000,000,000,000 times. Steps of this kind can be joined, so the number of them can be halved again and again.
thinking:
  limits: >-
    There can be 1,000,000,000,000 numbers, so you cannot go through them. But they have at most 18 digits, and a number of steps can be halved about 40 times.
  slow: >-
    Go through all numbers. Multiply the remainder by a power of ten that fits the number of digits, and add the next number.
  pattern: >-
    Writing down a number with d digits is always the same kind of step. Two such steps together are again a step of this kind, only with other factors.
  build: >-
    Let r be the remainder so far, and let c be the next number. A block of steps changes r to r × p + c × q + s, and c to c + t. For one number with d digits, p is 10 to the power of d, q is 1, s is 0, and t is the step between two numbers. To join two blocks, put the result of the first one into the second one. This gives new values for p, q, s and t. For each number of digits d, count how many of the numbers that are left are below 10 to the power of d. Join this many steps with doubling, and use the block on r and c.
  corners: >-
    The number of numbers with d digits must be rounded up. Some groups can be empty, if the step is large. The count of numbers that are left also limits the group. The next number c must be kept exactly and not only as a remainder, because its digits are counted.
complexity:
  time: O(d × log(n))
  space: O(1)
  why: There are at most 18 groups, and each one needs about 2 × log(n) times joining two blocks.
method:
  name: Join equal steps by doubling
  spot:
    - The same step is repeated very often
    - A step only multiplies and adds
    - The rule changes only a few times
  steps:
    - Write one step with a few factors.
    - Work out how two steps are joined.
    - Split the work into parts with the same rule.
    - Use doubling for each part.
  why: >-
    Take one block with p, q, s and t, and a second one with P, Q, S and T. After the first one, r is r × p + c × q + s, and the next number is c + t. The second one turns this into r × p × P + c × (q × P + Q) + s × P + t × Q + S. This has the same form as before, so a block can stand for any number of steps. Joining blocks in order gives the same result, no matter how they are grouped. So the steps of a group can be put together from blocks with 1, 2, 4, 8 and so on steps. All numbers of a group have the same number of digits, so the factor is really the same for each step. And taking remainders after each multiplication does not change the final remainder.
ways:
  - name: Number by number
    time: O(n)
    note: Fine for up to about a million numbers. Good for testing.
  - name: Tables with three rows
    time: O(d × log(n))
    note: Write a step as a table of 3 × 3 numbers, and use powers of tables. This is the same idea with more multiplications.
  - name: Blocks with four factors
    time: O(d × log(n))
    note: Only the factors that can change are kept.
tips:
  - If a step only multiplies by fixed numbers and adds, many equal steps can be joined into one.
  - Look for the places where the rule changes. Here it is only where the numbers get one more digit.
  - To count numbers below a limit in steps of b, round up the distance divided by b.
twists:
  - change: The numbers are written in base 2.
    then: Then there are up to 60 groups, and the factor is a power of 2.
  - change: Each number is written twice.
    then: One step becomes a different one, with two multiplications. Joining works as before.
  - change: The sum of all digits is asked.
    then: This is no step that multiplies and adds. Count how often each digit comes up at each place.
practice:
  name: Takahashi's Basics in Education and Learning
  url: https://atcoder.jp/contests/abc129/tasks/abc129_f
bug:
  hints:
    - In the samples, rounding makes no difference.
    - Take the numbers 3, 8, 13, 18 and 23. How many of them have one digit, and how many does the broken code count?
  broken: 'const fitting = (limit - next) / step'
  fixed: 'const fitting = (limit - next + step - 1n) / step'
  why: The numbers 3 and 8 are both below 10, but (10 - 3) / 5 rounded down is only 1. The number of numbers must be rounded up.
---
A machine prints the numbers of `n` tickets. The first number is `a`, and each following number is larger by `b`. So the numbers are `a`, `a + b`, `a + 2b` and so on.

But the machine forgets the spaces, and prints all numbers directly one after another. So on paper, there is one very long number.

What is the remainder of this long number when you divide it by `m`?

## Input

The first line has `n`, `a`, `b` and `m`.

## Output

Print the remainder.

## Limits

- `1 ≤ n, a, b ≤ 1,000,000,000,000`
- `2 ≤ m ≤ 1,000,000,000`
- the last ticket number has at most 18 digits
