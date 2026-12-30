---
title: Winners on the roll
level: medium
topic: number-theory
added: 2026-12-30T06:20:00+06:00
summary: A ticket wins if its number is prime. The numbers are huge, but the roll is short. How many tickets win?
time: 2
memory: 256
samples: 2
notes:
  - The winners are 11, 13, 17 and 19. Between 13 and 17, there are three tickets in a row that do not win.
  - Only 97 wins. The seven tickets from 90 to 96 come before it.
hints:
  - To test one number, you divide by all primes up to its square root. If you do this for a million tickets, you use the same primes again and again. Can one prime handle many tickets at once?
  - Take the prime 7. On the roll, every seventh ticket is divisible by it. Where is the first one, and how do you find the others without dividing?
  - Find all primes up to the square root of b. For each one, cross out its multiples on the roll. What is left wins. But be careful not to cross out the prime itself.
quiz:
  options: [dynamic-programming, segment-trees, stacks]
  tell: >-
    You need to know about divisors for many numbers in a row. Going from divisor to multiples is much faster than from number to divisors.
thinking:
  limits: >-
    The numbers go up to a trillion, but there are at most about a million tickets. A list from 1 to a trillion is not possible, but a list for the roll is.
  slow: >-
    Test each ticket by itself, with all possible divisors up to its square root. This takes up to a million steps for each ticket.
  pattern: >-
    Each number that is not prime has a divisor that is not larger than its square root. The square root of a trillion is only a million, so all useful primes fit into a small list.
  build: >-
    Cross out in a list up to the square root of b to get the small primes. Make a second list for the numbers a to b. For each prime p, begin at the first multiple of p that is at least a and at least p × p, and cross out every p-th number. Then walk through the roll, count what is left, and measure the longest row in between.
  corners: >-
    The number 1 does not win. If the roll has small numbers, the prime p itself may be on it, so begin at p × p. The longest row can be at the start or at the end of the roll. If no ticket wins, it is the whole roll. Numbers up to a trillion need 64 bits.
complexity:
  time: O((√b + b - a) × log log b)
  space: O(√b + b - a)
  why: Each prime p crosses out one p-th of the roll. All these parts together are only about three times the length of the roll.
method:
  name: Cross out on a small window
  spot:
    - Primes or divisors for many numbers in a row
    - The numbers are large, but the range is short
    - The square root of the largest number still fits into a list
  steps:
    - Find the primes up to the square root.
    - Make a list only for the window.
    - Compute the first multiple of each prime in it.
    - Cross out from there in equal steps.
  why: >-
    If a number is not prime, it is a product of two smaller ones, and the smaller of them is at most the square root. So it has a prime divisor p up to the square root of b. The number is also at least p × p if p is its smallest divisor. So it is crossed out by its smallest prime divisor. A prime number is never crossed out, because its only multiples of this kind would be itself, and we begin at p × p. So exactly the primes are left, besides 1, which has no prime divisor and must be removed by hand.
ways:
  - name: Test each ticket
    time: O((b - a) × √b)
    note: Good for checking with a few tickets.
  - name: Cross out in the window
    time: O((√b + b - a) × log log b)
    note: Best if you need all numbers of a range.
  - name: A quick test with powers
    time: O((b - a) × log b)
    note: There are tests with a few powers that are always right for numbers of this size. Best for single numbers that are far apart.
tips:
  - Keep the offset in one place. Ticket x is at place x - a in the list.
  - The first multiple of p that is at least a is p times (a / p, rounded up).
  - The same window works for other questions, like the smallest divisor of each number or the number of divisors.
twists:
  - change: Which two winners are closest to each other?
    then: Remember the last winner while you walk, and compare the distances.
  - change: The roll has a billion tickets.
    then: Work in windows of about a million, one after the other. The small primes stay the same.
  - change: A ticket wins if its number is not divisible by any square above 1.
    then: Cross out the multiples of p × p in place of p.
practice:
  name: Prime Generator
  url: https://www.spoj.com/problems/PRIME1/
bug:
  hints:
    - In the samples, all numbers on the roll are larger than the primes that you use.
    - The roll goes from 1 to 10. Which tickets are left?
  broken: 'const first = Math.ceil(a / prime) * prime'
  fixed: 'const first = Math.max(prime, Math.ceil(a / prime)) * prime'
  why: If the prime itself is on the roll, the broken line crosses it out as its own first multiple. So small winners get lost.
---
At the fair, there is a big roll of paper tickets. The tickets have the numbers `a`, `a + 1`, `a + 2` and so on, up to `b`.

The rule on the sign is short. A ticket wins if its number is a prime. A prime is a number larger than `1` that is only divisible by `1` and by itself.

You think about buying a few tickets in a row. How many tickets on the roll win? And how many tickets are in the longest row without a winner?

## Input

The first line has `a` and `b`.

## Output

Print the number of tickets that win and the length of the longest row of tickets that do not win.

## Limits

- `1 ≤ a ≤ b ≤ 1,000,000,000,000`
- `b - a ≤ 1,000,000`
