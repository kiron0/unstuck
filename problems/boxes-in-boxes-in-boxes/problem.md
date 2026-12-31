---
title: Boxes in boxes in boxes
level: hard
topic: number-theory
added: 2026-12-31T08:20:00+06:00
summary: Pack a gigantic number of cookies into boxes, these into larger boxes and so on, with as many steps as possible.
time: 4
memory: 256
samples: 2
notes:
  - For 105 cookies, there are at most three steps, with 3, 5 and 7. The number 49 is 7 × 7.
  - Both are primes, so there is only one step.
hints:
  - Which numbers can stand at a single step if there should be as many steps as possible? What are they for a small number like 60?
  - They are the prime factors. For a number with 18 digits, trying all divisors up to the root takes too long. But how large can the smallest prime factor be, and how could you find one without trying them all?
  - Walk through remainders with a simple rule like x × x + 1. Seen by a hidden factor p, this walk soon repeats itself, after about √p steps. Two walkers with different speeds find the repeat, and the greatest common divisor of their distance and the number shows the factor.
quiz:
  options: [fast-powers, hashing, graphs]
  tell: >-
    A huge number must be split into its prime factors. Its size rules out trying divisors, so you need facts about remainders.
thinking:
  limits: >-
    The numbers go up to 1,000,000,000,000,000,000. If such a number has two factors of about the same size, trying divisors takes 1,000,000,000 steps. A walk through remainders finds a factor of this size after about 30,000 to 100,000 steps.
  slow: >-
    Divide by 2, 3, 4 and so on as long as it works, and stop at the root of what is left. This is fine for numbers up to about 1,000,000,000,000.
  pattern: >-
    In a walk that looks random among p values, you meet an old value after about √p steps. This is the same effect as with birthdays, where 23 people are enough for a common one. You do not know p, but the greatest common divisor can see it.
  build: >-
    First, write a test for primes with powers (Miller-Rabin). If the number is a prime, it is finished. Otherwise, take out small primes directly. For the rest, let two walkers start at 2 with the rule x × x + c. One makes one step, and the other makes two. Multiply their distances together, and compute the greatest common divisor with the number every 100 steps. If it is larger than 1, you have a divisor. If both walkers meet before that, try again with the next c. Then split both parts in the same way.
  corners: >-
    A divisor that you find does not have to be a prime, so test it again. For the square of a prime, the walk can need more than one c. The product of distances can become 0, and then the last distance alone shows a divisor. Products have up to 36 digits. The factors must be printed as numbers in sorted order.
complexity:
  time: O(q × ⁴√n × log n)
  space: O(log n)
  why: A composite number n has a prime factor of at most √n, and the walk finds it after about the root of this factor. Only the few factors are stored.
method:
  name: Walk until remainders repeat (Pollard rho)
  spot:
    - A huge number must be factored
    - Trying divisors is too slow
    - Only a few numbers are given
  steps:
    - Test if the number is a prime.
    - Let two walkers run at different speeds.
    - Look at the common divisor of their distance and the number.
    - Split both parts again.
  why: >-
    Suppose p is a prime factor of n. The rule uses remainders for n, but if you look at them only by p, it is also a walk among p values. There, it must come back to an old value and then run in a circle. The faster walker catches the slower one in this circle. At this moment, their distance is a multiple of p, usually without being a multiple of n, because the walks for the other factors repeat at other times. So the greatest common divisor of the distance and n is a real divisor. This takes about √p steps for a walk that behaves like a random one. The answer is always right, because each part is tested for being a prime, and only the time depends on luck.
ways:
  - name: Try all divisors
    time: O(√n)
    note: Certain and short. Good for testing.
  - name: List of all primes up to the cube root
    time: O(∛n)
    note: After removing them, at most two prime factors are left, but you still have to find them.
  - name: Walk with two speeds
    time: O(⁴√n)
    note: Together with a fast test for primes, it handles numbers with 18 digits at once.
tips:
  - Computing a greatest common divisor is much slower than multiplying. Collect about 100 distances in one product first.
  - Take out small primes before the walk starts. They cause most of the special cases.
  - In JavaScript, sort without a rule compares as text, also for BigInt. Then 11 comes before 2.
twists:
  - change: You want the number of all divisors.
    then: Count how often each prime factor appears. Add 1 to each count, and multiply them.
  - change: There are 1,000,000 numbers, but all are below 10,000,000.
    then: Store the smallest prime factor of each number in a table once. Then divide again and again.
  - change: You want the number of values below n that share no divisor with n.
    then: For each different prime factor p, divide n by p and multiply it by p - 1.
practice:
  name: Integer Factorization (15 digits)
  url: https://www.spoj.com/problems/FACT0/
bug:
  hints:
    - In the samples, all factors of a number have the same number of digits.
    - What is printed for 22? In which order does JavaScript sort 2 and 11?
  broken: 'return factors(BigInt(cookies)).sort().join(" ")'
  fixed: 'return factors(BigInt(cookies)).sort((a, b) => (a < b ? -1 : 1)).join(" ")'
  why: Without a rule, the values are sorted as text. Then 11 stands before 2, because 1 comes before 2. The comparison must use the numbers.
---
A cookie factory has an enormous order. All cookies must be packed in steps. First, the cookies go into boxes, and each box holds the same number. Then these boxes go into larger boxes, again with the same number in each. This goes on until there is only one box left.

At each step, at least two things go into every box, all boxes of a step are equally full, and nothing may be left over. The factory loves boxes, so there should be as many steps as possible.

Which numbers are used in the steps?

## Input

The first line has `q`, the number of orders. Each of the next `q` lines has the number of cookies in one order.

## Output

For each order, print how many things go into a box at each step, from the smallest number to the largest, on one line. It can be shown that these numbers are always the same if there are as many steps as possible.

## Limits

- `1 ≤ q ≤ 20`
- the number of cookies is from `2` to `1,000,000,000,000,000,000`
