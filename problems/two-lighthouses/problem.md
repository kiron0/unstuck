---
title: Two lighthouses
level: hard
topic: number-theory
added: 2026-12-29T05:18:00+06:00
summary: Two lighthouses flash again and again, each in its own rhythm. Find the first second in which both flash.
time: 2
memory: 256
samples: 2
notes:
  - In the first night, one flashes in seconds 2, 5, 8 and the other in seconds 3 and 8. In the second night, one flashes only in odd seconds and the other only in even ones. In the third, both flash in second 4 at once.
  - The first lighthouse flashes in seconds 1, 8, 15 and 22, and the other one in seconds 2, 12 and 22.
hints:
  - Write down the seconds of the first lighthouse as a + x × p. What must be true for x, so that the second one flashes too?
  - The number x × p must have the same remainder as b - a when you divide by q. So you would like to "divide by p". When is that possible with remainders?
  - First divide p, q and b - a by the greatest common divisor of p and q. If b - a cannot be divided, there is no answer. After that, p has an inverse modulo q, and the extended Euclidean algorithm finds it.
quiz:
  options: [backtracking, union-find, binary-search]
  tell: >-
    Two rhythms and the first moment when they meet. That is a question about remainders, and the greatest common divisor decides whether there is an answer.
thinking:
  limits: >-
    The answer can be close to 10^18, so you cannot go through the seconds. There are also up to 100,000 nights, so each one needs an answer in about 50 steps.
  slow: >-
    Go from flash to flash of the first lighthouse, and test each second with the other one. After q flashes, everything repeats. That is a billion steps for one night.
  pattern: >-
    All that counts about a second is its remainder for each of the two rhythms. Both have to flash, so `x × p` must have the remainder `b - a` modulo `q`. This is an equation with one unknown, and it is solved like any other, by dividing. With remainders, dividing means multiplying by an inverse.
  build: >-
    Run the Euclidean algorithm for `p` and `q`, and keep track of how each remainder is made from `p`. At the end you have the divisor `g` and a number `u` with `u × p = g` modulo `q`. If `b - a` cannot be divided by `g`, print `-1`. If it can, the smallest `x` is `(b - a) / g × u` modulo `q / g`, and the answer is `a + x × p`.
  corners: >-
    `b - a` and `u` can both be negative, and in most languages the remainder is then negative too. Add the modulus once in this case. The products reach 10^18, which is too large for exact numbers in TypeScript, so use BigInt there. The modulus is `q / g` and not `q`, or you may miss the first meeting.
complexity:
  time: O(log q) for each night
  space: O(1)
  why: The Euclidean algorithm makes the numbers at least half as large every two steps.
method:
  name: Solve an equation with remainders
  spot:
    - Two or more things repeat with different periods
    - You need the first moment when they fall together
    - The number of steps is unknown, and only its effect modulo something counts
  steps:
    - Write one condition with an unknown number of steps.
    - Turn the other condition into an equation with remainders.
    - Divide everything by the greatest common divisor, or stop if this is not possible.
    - Multiply by the inverse from the extended Euclidean algorithm.
    - Bring the result into the range from zero to the modulus minus one.
  why: >-
    Every sum of multiples of `p` and `q` can be divided by `g`, so `b - a` must be too. After the division, `p / g` and `q / g` share no divisor, so different values of `x` below `q / g` give different remainders. All remainders appear exactly once, and one of them is the right one. So there is exactly one `x` in this range, and it gives the first meeting.
ways:
  - name: Test each flash of one lighthouse
    time: O(q)
    note: Take the flashes of the one with the longer period, so there are fewer. Good up to about a million.
  - name: The extended Euclidean algorithm
    time: O(log q)
    note: Works for all periods.
  - name: An inverse with a power
    time: O(log q)
    note: Only if the modulus is a prime number. Here it can be any number.
tips:
  - Write a small function that returns the remainder as a positive number, and use it everywhere.
  - In the extended algorithm, both columns change with the same rule. If you remember one, you have the other.
  - Two periods meet again after their least common multiple, never earlier.
twists:
  - change: There are three lighthouses
    then: Combine the first two. They act like one lighthouse with the first meeting as its start and the least common multiple as its period.
  - change: Each flash lasts several seconds
    then: Try every pair of seconds inside the two flashes, and take the smallest answer.
  - change: How often do they meet before second t?
    then: Take the first meeting, and count steps of the least common multiple from there.
practice:
  name: Throne
  url: https://atcoder.jp/contests/abc186/tasks/abc186_e
bug:
  hints:
    - In both samples, the first lighthouse never starts later than the second one.
    - What is the remainder of a negative number in TypeScript?
  broken: 'const steps = part'
  fixed: 'const steps = part < 0n ? part + modulus : part'
  why: If the second lighthouse starts first, the difference is negative, and so is the remainder. Then the broken line goes back in time, to a moment before the first flash.
---
Two lighthouses stand on a coast. In each night, the first one flashes in second `a` for the first time, and then again every `p` seconds. The second one flashes in second `b` for the first time, and then every `q` seconds.

A sailor waits for the first second in which both lighthouses flash. The rhythms change from night to night, so find this second for each of `n` nights.

## Input

The first line has `n`. Each of the next `n` lines has `a`, `p`, `b` and `q` for one night.

## Output

Print one line for each night, the first second in which both flash. If this never happens, print `-1`.

## Limits

- `1 ≤ n ≤ 100,000`
- `1 ≤ a ≤ p ≤ 1,000,000,000`
- `1 ≤ b ≤ q ≤ 1,000,000,000`
