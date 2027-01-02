---
title: Number machines on the night shift
level: medium
topic: fast-powers
added: 2027-01-02T11:18:00+06:00
summary: Machines multiply and add, and all of them run again and again. What comes out at the end?
time: 1
memory: 256
samples: 2
notes:
  - The only machine makes 3 × 1 + 4 = 7 from 1. In the second round, it makes 3 × 7 + 4 = 25.
  - Both machines only add something, 2 and 5. In 10 rounds, this is 70 more than at the start.
hints:
  - Put a number x into two machines, one after the other. Write the result as one formula. What kind of formula is it?
  - So all machines together behave like one single machine. Which two numbers describe it?
  - Now one machine has to run k times, and k is gigantic. What do you get if you join a machine with itself? And then again?
quiz:
  options: [number-theory, dynamic-programming, prefix-sums]
  tell: >-
    The same step is repeated a gigantic number of times, and two steps can be joined into one step of the same kind.
thinking:
  limits: >-
    There can be 1,000,000,000,000,000,000 rounds, so a loop over the rounds never ends. But this number can be halved only about 60 times.
  slow: >-
    Play all rounds with all machines, one after the other.
  pattern: >-
    If you multiply and add, and then multiply and add again, the result is still one multiplication and one addition.
  build: >-
    Describe a machine by its factor and its shift. Join all machines of one round in their order. If the first one is a × x + b and the second one is c × x + d, both together are (a × c) × x + (b × c + d). Now use the binary digits of k. If the last digit is 1, let the current machine work on x once. Then join the machine with itself, and drop the last digit.
  corners: >-
    The order of the machines is important. Multiplying first and then adding is different from adding first. The well-known formula for such sums divides by the factor minus 1, and this fails if the factor is 1. Joining machines needs no division. A factor can also be 0.
complexity:
  time: O(m + log(k))
  space: O(1)
  why: All machines are joined once, and then k is halved about 60 times.
method:
  name: Join steps, then double them
  spot:
    - A fixed step is repeated very often
    - Two steps make one step of the same kind
    - Only the final result is wanted
  steps:
    - Describe one step with a few numbers.
    - Join all steps of one round.
    - Double the round again and again.
    - Use the doubled rounds for the binary digits of k.
  why: >-
    If a machine gives a × x + b, and the next one takes this and gives c × (a × x + b) + d, then this is (a × c) × x + (b × c + d). So two machines are always equal to one machine, and the same is true for a whole round. Joining machines does not depend on where you put the brackets, as long as the order stays. So k rounds can be grouped as you like, for example into groups with 1, 2, 4, 8 rounds and so on. Each group is the last one joined with itself. The binary digits of k say which groups are needed. All groups are made of the same round, so their order does not matter. Remainders can be taken after each step, because only sums and products are used.
ways:
  - name: Play all rounds
    time: O(m × k)
    note: Good for testing with few rounds.
  - name: One joined machine, k times
    time: O(m + k)
    note: Better, but still hopeless for a gigantic k.
  - name: Double the joined machine
    time: O(m + log(k))
    note: Two numbers are enough, and no tables are needed.
  - name: Formula for the sum
    time: O(m + log(k))
    note: The result is a power of the factor times x, plus a sum of powers. It needs a division and a special case for the factor 1.
tips:
  - Ask if two steps can be joined into one step of the same kind. If yes, you can double.
  - Write down the order of the steps, and test it with one machine that multiplies and one that adds.
  - Prefer doubling to a formula with a division when you use remainders.
twists:
  - change: There are many questions with different k.
    then: Keep the machines for 1, 2, 4, 8 rounds and so on. Then each question takes about 60 steps.
  - change: A machine can also use the number before the last one.
    then: Then describe a step with a table of 3 × 3 numbers.
  - change: One machine in the row changes from time to time.
    then: Keep the machines in a segment tree, and join them from left to right.
practice:
  name: Iterated Linear Function
  url: https://codeforces.com/problemset/problem/678/D
bug:
  hints:
    - In the samples, there is only one machine, or all machines only add.
    - Put 1 into a machine that adds 1, and then into one that doubles. What comes out? What does the broken code say?
  broken: 'shift = (shift + b * factor) % mod'
  fixed: 'shift = (shift * a + b) % mod'
  why: The next machine multiplies everything that was added before. The broken line treats the machines as if they ran in the opposite order.
---
In a factory, `m` machines stand in a row. Machine `i` has two numbers `a` and `b`. If you put the number `x` into it, the number `a × x + b` comes out.

At night, all machines work together. The start number `x` goes into the first machine, its result goes into the second machine, and so on. The result of the last machine goes back into the first one, and the next round begins. This is done for `k` rounds.

What comes out of the last machine at the end?

## Input

The first line has `m`, `k` and `x`. Then `m` lines follow with `a` and `b` for each machine, in the order of the row.

## Output

The number can be very large. Print its remainder when you divide it by `1,000,000,007`.

## Limits

- `1 ≤ m ≤ 1,000`
- `1 ≤ k ≤ 1,000,000,000,000,000,000`
- `0 ≤ a, b, x ≤ 1,000,000,000`
