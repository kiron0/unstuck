---
title: The last three multiplied
level: hard
topic: fast-powers
added: 2027-01-02T19:12:00+06:00
summary: Each new number is k times the last three numbers multiplied. What is the n-th one, far away in the row?
time: 1
memory: 256
samples: 2
notes:
  - Number 4 is 2 × 1 × 2 × 3 = 12, and number 5 is 2 × 2 × 3 × 12 = 144.
  - Number 2 is already on the wall at the beginning.
hints:
  - Every number in the row is a product of many copies of the first three numbers and of k. What do you have to know about these copies?
  - Count how often k is in number n. How does this count follow from the three counts before? And what about the first number?
  - The counts follow a rule with plus only, so a small table can jump over many steps. But the counts are gigantic. What can you take away from an exponent without changing the remainder of the power?
quiz:
  options: [number-theory, dynamic-programming, bits]
  tell: >-
    Each number depends on the last three by a fixed rule, and the index is far too large for a loop.
thinking:
  limits: >-
    The index can be 1,000,000,000,000,000,000, so nobody can go step by step. The numbers themselves would have more digits than there are atoms in the world.
  slow: >-
    Compute each number from the last three, with remainders, until you reach number n.
  pattern: >-
    Products of powers become sums of exponents. So a rule with times turns into a rule with plus, and this is what tables can do.
  build: >-
    Write number n as a product of the first number, the second one, the third one and k, each to some power. The exponents of each of the three numbers follow the rule that the new one is the sum of the last three. For k, it is the sum of the last three plus 1. Put this into a table with 4 rows, in which the last row stands for the plus 1. Raise it to the power n - 3 by squaring. The first row of the result holds all four exponents. In these steps, take remainders after dividing by p - 1, where p is the given prime. At the end, compute four powers with remainders by p, and multiply them.
  corners: >-
    For n up to 3, the answer is given. The exponents need the remainder by p - 1, and only the real numbers need the remainder by p. Use a type that can hold the products.
complexity:
  time: O(log(n))
  space: O(1)
  why: The table has 4 rows, and the number of steps is halved each time. The four powers at the end are fast too.
method:
  name: Turn products into sums of exponents
  spot:
    - A rule that multiplies earlier values
    - A gigantic index
    - The result is wanted after dividing by a prime
  steps:
    - Write each value as a product of powers.
    - Find the rule for each exponent.
    - Jump with a power of a table, modulo p - 1.
    - Put the exponents back into powers.
  why: >-
    If you multiply powers of the same number, the exponents are added. So each exponent of a new number is the sum of the three exponents before it, and for k there is one more, because the rule has its own factor k. This is a fixed rule with plus, so a table with fixed entries does one step, and its power does many steps at once. The little theorem of Fermat says that x to the power p - 1 has the remainder 1, if p is a prime and x is not a multiple of p. Here, all starting numbers and k are smaller than p, so this is true for them. So you can take p - 1 away from an exponent as often as you like, and the remainder of the power stays the same. This is the same as using only the remainder of the exponent after dividing by p - 1.
ways:
  - name: Step by step
    time: O(n)
    note: Good for testing with a small index.
  - name: Exponents and a table
    time: O(log(n))
    note: One table for all four exponents.
tips:
  - If a rule multiplies, look at the exponents. They follow a rule that adds.
  - A constant in a rule gets its own row in the table, which always stays 1.
  - Exponents live modulo p - 1, and values live modulo p. Never mix them.
twists:
  - change: The factor is not k, but k to the power of the index.
    then: Add one more row that counts the index up by 1 in each step.
  - change: A starting number may be a multiple of p.
    then: Then all numbers from some point on have the remainder 0. Test this alone, because the theorem does not hold there.
  - change: The new number is the sum of the last three.
    then: Then the table works on the numbers themselves, and no powers are needed at the end.
practice:
  name: Product Oriented Recurrence
  url: https://codeforces.com/problemset/problem/1182/E
bug:
  hints:
    - In the samples, all exponents are small.
    - At about number 37, the exponents become larger than 1,000,000,007. By which number may you reduce an exponent?
  broken: 'const order = prime'
  fixed: 'const order = prime - 1n'
  why: The remainders of powers repeat after p - 1 steps and not after p steps. So an exponent that was reduced by p gives a wrong power.
---
On a wall, there is a row of numbers. The first three numbers are given. After this, each new number is made in the same way. Take the last three numbers and a fixed number `k`, and multiply all four.

Which number is at place `n` of the row? It can be gigantic, so print its remainder after dividing by 1,000,000,007.

## Input

The first line has `n` and `k`. The second line has the first three numbers of the row.

## Output

Print the remainder of number `n` after dividing by 1,000,000,007.

## Limits

- `1 ≤ n ≤ 1,000,000,000,000,000,000`
- `k` and the first three numbers are from `1` to `1,000,000,000`
