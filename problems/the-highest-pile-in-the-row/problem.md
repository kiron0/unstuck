---
title: The highest pile in the row
level: medium
topic: binary-search
added: 2027-01-02T21:16:00+06:00
summary: Neighbouring piles differ by at most one stone. How high can pile k be with s stones?
time: 1
memory: 256
samples: 2
notes:
  - The heights 1, 2, 1, 1 need 5 stones. With 3 stones on pile 2, you would need at least 2 + 3 + 2 + 1 = 8.
  - The heights 3, 2, 1 need exactly 6 stones.
hints:
  - Say that pile k must have 5 stones. Which heights do you choose for the other piles, if you want to use as few stones as possible?
  - If you can build it with height h at pile k, can you also build it with h - 1? What does this allow you to do?
  - To test a height, you need the sum of the piles on each side. They go down by 1 until they reach 1. Can you find this sum without a loop?
quiz:
  options: [greedy, number-theory, two-pointers]
  tell: >-
    If some height works, each smaller one works too. So you can guess a height and test it.
thinking:
  limits: >-
    There can be 1,000,000,000 piles and as many stones. So you can neither go through all piles nor through all heights.
  slow: >-
    Try the heights 1, 2, 3 and so on for pile k. For each one, build the cheapest row and add up all piles.
  pattern: >-
    The question asks for the largest number that works, and a test for one number is easy.
  build: >-
    Halve the range of possible heights from 1 to s. To test a height h, count the stones on both sides of pile k. On one side, there are p piles, and the first one needs h - 1 stones. If h - 1 is at least p, the heights are p numbers that go down by 1, and their sum is p × (first + last) / 2. Otherwise they go down to 1, and all piles behind that have 1 stone each. So the sum is (h - 1) × h / 2 plus the number of these other piles. If both sides and h together are not more than s, the height works.
  corners: >-
    Pile k can be at the beginning or the end of the row, and then one side has no piles. If s is equal to n, each pile gets exactly 1 stone. The products can be larger than 32 binary digits allow.
complexity:
  time: O(log(s))
  space: O(1)
  why: There are about 30 guesses, and each test needs only a few calculations.
method:
  name: Guess the height, add up the slopes
  spot:
    - The largest or smallest number that works is asked
    - If one number works, all smaller ones work
    - The cheapest plan for one number is clear
  steps:
    - Find the cheapest plan for a fixed number.
    - Write its price as a formula.
    - Halve the range of guesses.
  why: >-
    If pile k has h stones, the next pile has at least h - 1, the one after that at least h - 2, and so on, and no pile has less than 1. So pile i has at least the larger one of 1 and h minus the distance from i to k. These heights are allowed together, because neighbours differ by at most 1. So they are the cheapest row for h. If h gets smaller by 1, none of these heights gets larger. So the price never goes up when h goes down. This means that all working heights come first, then all others, and halving finds the last one that works. Stones that are left over do not matter, because you do not have to use all of them.
ways:
  - name: Row after row
    time: O(s × n)
    note: Build the cheapest row for each height. Good for testing.
  - name: Raise it level by level
    time: O(n)
    note: Begin with 1 everywhere. Raising pile k by 1 raises one more pile on each side, as long as there are piles.
  - name: Guess and formula
    time: O(log(s))
    note: Needs the sum of numbers that go down by 1.
tips:
  - Fix the number that is asked for, and look for the cheapest plan. This is often much easier.
  - The sum of numbers in equal steps is the number of items times the average of the first and the last one.
  - Test your formula with a short loop before you use it.
twists:
  - change: Piles may also be empty.
    then: The smallest height is now 0, so the other piles cost nothing. Or give each pile one stone more, answer the old question with s + n stones, and take 1 away.
  - change: Neighbours may differ by up to d.
    then: The heights now go down in steps of d, and the last step before 1 can be smaller.
  - change: The row is a ring.
    then: Then both sides together have n - 1 piles, and you share them as equally as possible.
practice:
  name: Maximum Value at a Given Index in a Bounded Array
  url: https://leetcode.com/problems/maximum-value-at-a-given-index-in-a-bounded-array/
bug:
  hints:
    - In the samples, there are nearly no piles that are far away from pile k.
    - Take 5 piles, 5 stones, and the pile in the middle. How many stones are left after each pile got one?
  broken: 'if (first < piles) return (first * (first + 1)) / 2'
  fixed: 'if (first < piles) return (first * (first + 1)) / 2 + (piles - first)'
  why: Piles that are far away still need 1 stone each. The broken line forgets them, so it thinks that there are more stones for pile k.
---
You have `s` stones and want to build `n` piles in a row. Each pile needs at least one stone, and two neighbouring piles may differ by at most one stone.

Pile `k` should be as high as possible. You do not have to use all stones.

How many stones can pile `k` have?

## Input

One line has `n`, `k` and `s`.

## Output

Print the largest possible height of pile `k`.

## Limits

- `1 ≤ n ≤ s ≤ 1,000,000,000`
- `1 ≤ k ≤ n`
