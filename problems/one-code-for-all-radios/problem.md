---
title: One code for all radios
level: medium
topic: tries
added: 2027-01-02T00:18:00+06:00
summary: The noise of a radio is its number XOR your code. Choose one code so that the loudest radio is as quiet as possible.
time: 1
memory: 256
samples: 2
notes:
  - With the code 7, the noises are 6, 5, 2 and 1. So the loudest radio has the noise 6, and no other code is better.
  - With the code 4, the noises are 0 and 8. The two numbers differ at the place with the value 8, so one of the radios always has at least this noise.
hints:
  - Look only at the highest binary place. When can you choose the code so that no radio has a 1 there after the XOR?
  - If some radios have a 0 at this place and others have a 1, one of the two groups gets a 1, whatever you do. Does the other group still matter?
  - So there are two choices, and each one leaves a single group that matters. Solve the same question for this group with the lower places, and take the better choice.
quiz:
  options: [bits, greedy, binary-search]
  tell: >-
    The highest binary place decides first. It splits the numbers into two branches, and each branch is the same question with one place less.
thinking:
  limits: >-
    There are about 1,000,000,000 possible codes, and up to 200,000 radios. Trying all codes is hopeless. But there are only 30 binary places, and each radio is in one group for each place.
  slow: >-
    Try each code from 0 up to the largest useful one, and compute the loudest noise.
  pattern: >-
    A higher place is worth more than all lower places together. So decide from the top, and split the numbers by their digit, like in a tree of digits.
  build: >-
    Write a function for a group of numbers and a binary place. Split the group into the numbers with a 1 and the ones with a 0 at this place. If one part is empty, this place costs nothing, so go on with the other part. If both parts have numbers, this place costs its value. Add the smaller result of the two parts for the next place. Below the lowest place, the result is 0.
  corners: >-
    With one radio, or if all numbers are equal, the answer is 0. An empty part must not be used as the better choice, because its result would be 0. The code can have any value, also one that is not among the numbers.
complexity:
  time: O(30 × n)
  space: O(n)
  why: For each binary place, every number is in at most one group and is looked at once.
method:
  name: Split by the highest place, then choose a branch
  spot:
    - XOR with a number that you can choose
    - The largest result should be small
    - Numbers have few binary places
  steps:
    - Split the numbers by the highest place.
    - If all are equal there, go on for free.
    - Otherwise pay for this place.
    - Solve both parts and take the better one.
  why: >-
    If all numbers of a group have the same digit at the highest place, choose the same digit for the code. Then no noise has a 1 there, which is the best that can happen. If both digits are there, each choice gives a 1 to one of the parts. All noises of this part are larger than all noises of the other part, because the highest place is worth more than all lower ones together. So only this part decides about the loudest radio, and the lower digits of the code can be chosen just for it. So the best result is the value of the place plus the best result of one of the two parts, and we may choose which one.
ways:
  - name: Try all codes
    time: O(2ᵇ × n)
    note: For numbers with few binary places b. Good for testing.
  - name: Build a tree of digits
    time: O(30 × n)
    note: Put all numbers into a trie, and walk through it with the same rule. This helps if numbers are added later.
  - name: Split lists directly
    time: O(30 × n)
    note: The same tree, but it is never stored. The lists are split on the way down.
tips:
  - For XOR, go from the highest binary place to the lowest one. An earlier place always beats all later ones.
  - Ask which items still matter after a decision. Here it is always only one branch.
  - Watch out for empty groups when you take the smaller one of two results.
twists:
  - change: The smallest noise should be as large as possible.
    then: The same splitting works with other rules. If both digits are there, some radio always gets a 0.
  - change: The sum of all noises should be small.
    then: Now each place can be decided on its own. Choose the digit that most of the numbers have.
  - change: The code must be smaller than a given limit.
    then: Go down the tree together with the digits of the limit, and remember if the code is already smaller.
practice:
  name: Dr. Evil Underscores
  url: https://codeforces.com/problemset/problem/1285/D
bug:
  hints:
    - In the samples, it makes no difference which of the two groups gets the 1.
    - Try the radios 1, 2 and 3. Which of the two groups at the place with the value 2 is easier to keep quiet?
  broken: 'return 2 ** place + Math.max(quietest(on, place - 1), quietest(off, place - 1))'
  fixed: 'return 2 ** place + Math.min(quietest(on, place - 1), quietest(off, place - 1))'
  why: You choose the code, so you also choose which group gets the 1. The broken line always takes the worse group.
---
There are `n` radios, and each one has a number. You set one code for all of them. The noise of a radio is its number XOR the code.

XOR compares two numbers in binary, place by place. The result has a `1` where the two digits differ, and a `0` where they are equal. For example, `5` is `101` and `3` is `011`, so `5 XOR 3` is `110`, which is `6`.

The code can be any whole number from `0` on. Choose it so that the noise of the loudest radio is as small as possible. What is this noise?

## Input

The first line has `n`. The second line has the `n` numbers of the radios.

## Output

Print the smallest possible noise of the loudest radio.

## Limits

- `1 ≤ n ≤ 200,000`
- each number is from `0` to `1,073,741,823`, which is `2³⁰ - 1`
