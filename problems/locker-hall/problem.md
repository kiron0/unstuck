---
title: Locker hall
level: easy
topic: number-theory
added: 2026-12-28T21:36:00+06:00
summary: Student number i touches every i-th locker. Find the locker that gets touched the most.
time: 2
memory: 256
samples: 2
notes:
  - Students 1, 2, 3 and 6 touch locker 6. No other locker gets more than three touches.
  - Only students 2 and 3 walk. They both stop at locker 6, and every other locker gets at most one touch.
hints:
  - Which students touch locker 12? What do their numbers have in common?
  - You could search for the divisors of each locker. But it is easier the other way round, from the students to the lockers.
  - Let every student walk and add one to each locker they touch. Student `i` makes only `n / i` stops. Add these up before you decide that it is too slow.
quiz:
  options: [prefix-sums, hashing, dynamic-programming]
  tell: >-
    Something happens at every i-th place, for every i. Going through the multiples of each number is called a sieve, and it is much faster than it looks.
thinking:
  limits: >-
    A million lockers and up to a million students. A million times a million is impossible. A million times 20 is easy.
  slow: >-
    For each locker, test every student and check whether the number divides. Nearly all of these tests fail, because most numbers have only a few divisors.
  pattern: >-
    Do not search for something that you can generate. The lockers of student `i` are `i`, `2i`, `3i` and so on. You know them without a single test, and every stop is a hit.
  build: >-
    Keep one counter for each locker. For each student from `a` to `b`, step through the multiples and add one. All steps together are `n/1 + n/2 + n/3 + ...`, which is about `n` times 14 for a million lockers. Then take the locker with the highest counter.
  corners: >-
    Several lockers can share the highest count, and the lowest number wins. If the first student has a high number, many lockers in front are never touched at all.
complexity:
  time: O(n log n)
  space: O(n)
  why: The sum of n / i over all i grows like n log n.
method:
  name: Walk the multiples
  spot:
    - You need divisors, or something about them, for all numbers up to `n`
    - '"Every i-th place" for every `i`'
    - Testing each pair would mostly fail
  steps:
    - Make a counter for each number up to `n`.
    - For each `i`, step through `i`, `2i`, `3i` and so on, and update the counters.
    - Read the answer from the counters.
  why: >-
    Student `i` touches locker `m` exactly when `i` divides `m`, which means that `m` is a multiple of `i`. The inner loop visits all of these and nothing else. Each touch is counted once, by its own student.
ways:
  - name: Test every student for every locker
    time: O(n²)
    note: Up to about 10,000 lockers.
  - name: Find the divisors of each locker up to its root
    time: O(n × √n)
    note: A billion steps for a million lockers.
  - name: Walk the multiples
    time: O(n log n)
    note: About 14 million steps for a million lockers.
tips:
  - Remember the sum `n/1 + n/2 + n/3 + ...`. It is about `n` times the natural logarithm of `n`.
  - Two nested loops are not always `n²`. Add up the real number of steps before you give up.
  - Go through the lockers from left to right and replace the best only when a count is larger. Then ties are right for free.
twists:
  - change: The sum of the divisors
    then: Add `i` in place of `1`.
  - change: Find all primes
    then: Walk only the multiples of primes, and cross them out. This is the sieve of Eratosthenes.
  - change: One huge locker number
    then: A table is impossible. Test divisors up to the root, or split the number into primes.
practice:
  name: Counting Divisors
  url: https://cses.fi/problemset/task/1713
bug:
  hints:
    - In the samples, a single locker is ahead of all others. Try 5 lockers.
    - Two lockers have the same count. Which one does the loop keep?
  broken: if (touches[locker] >= touches[best]) best = locker
  fixed: if (touches[locker] > touches[best]) best = locker
  why: With `>=`, a later locker with the same count replaces the earlier one. The task asks for the lowest number.
---
A school hall has `n` lockers in a row, numbered from `1` to `n`. The students with the numbers from `a` to `b` walk along the hall, one after another. Student `i` touches every `i`-th locker: `i`, `2i`, `3i` and so on.

Find the locker that is touched most often.

## Input

One line with `n`, `a` and `b`.

## Output

Print two numbers: the locker that is touched most often, and how often that happens. If several lockers share the highest count, take the one with the lowest number.

## Limits

- `1 ≤ a ≤ b ≤ n ≤ 1,000,000`
