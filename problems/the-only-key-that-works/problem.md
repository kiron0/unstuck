---
title: The only key that works
level: medium
topic: number-theory
added: 2027-01-01T03:21:00+06:00
summary: Only one digit key still works. How often must you press it to get a multiple of k?
time: 2
memory: 256
samples: 2
notes:
  - The number 444 is 12 × 37. The numbers 4 and 44 are not multiples of 12.
  - Every number that you can type is odd, so it is never a multiple of 2.
hints:
  - The number can have thousands of digits, and you cannot store it. Do you need the whole number to know if it is a multiple of k?
  - If you know the remainder of a number, what is the remainder after one more digit d? And when can you give up?
  - The new remainder is (old × 10 + d) % k. There are only k different remainders. If you have not seen 0 after k steps, you will never see it.
quiz:
  options: [strings, dynamic-programming, fast-powers]
  tell: >-
    A gigantic number that grows digit by digit, and only divisibility matters. So keep the remainder. It can take only k values, and this also tells you when to stop.
thinking:
  limits: >-
    k can be 1,000,000, and the answer can have a million digits. With remainders, one step for each key press is enough, and there are at most k steps.
  slow: >-
    Build the real number with a type for huge integers, and divide it each time. This works for some thousand digits.
  pattern: >-
    Adding a digit at the end is the same as multiplying by 10 and adding the digit. This calculation can be done with the remainder alone. And because there are only k remainders, the row of remainders must repeat after at most k steps.
  build: >-
    Start with the remainder 0. Repeat at most k times: multiply by 10, add the digit, and take the remainder. If it is 0, print the number of steps so far. If the loop ends without a 0, print -1.
  corners: >-
    If k is 1, one press is enough. The answer can be exactly k, for example 3 for the digit 1 and k = 3, so the last step counts too. If k is a multiple of 10, there is never an answer, because the last digit is not 0.
complexity:
  time: O(k)
  space: O(1)
  why: There are at most k steps, and each step is a small calculation.
method:
  name: Follow the remainder until it repeats
  spot:
    - A number that grows digit by digit
    - Only divisibility by k is asked
    - The process could go on forever
  steps:
    - Keep the remainder and not the number.
    - Find the rule for the next remainder.
    - Stop when you see the remainder you want.
    - Give up after as many steps as there are remainders.
  why: >-
    The next remainder depends only on the last one. So if a remainder appears for the second time, everything after it repeats too, and nothing new will ever come. Suppose that the first k remainders are all different from 0. Then they are k values from only k - 1 possible ones, so at least one of them appears twice. From there on, the row runs in a circle that has no 0 in it. The remainders before the circle have no 0 either. That is why you can stop after k steps. If there is a 0, the first one belongs to the shortest number.
ways:
  - name: Real numbers
    time: O(k²)
    note: With huge integers. Good for testing with a small k.
  - name: Mark the seen remainders
    time: O(k)
    note: Store each remainder in a table, and stop at the first repetition. This is sometimes earlier, but it needs memory.
  - name: Count the steps
    time: O(k)
    note: No table is needed, because k steps are always enough.
  - name: Smallest exponent
    time: O(√k)
    note: The number with n digits d is d × (10^n - 1) / 9. So the task is to find the smallest n for which 10^n has the remainder 1 for a certain divisor. This n divides a number that you can compute from the prime factors.
tips:
  - Before you use huge integers, ask if a remainder is enough.
  - When a process has only k possible states, it repeats after at most k steps. This gives you a safe end for the loop.
  - Check the last allowed step. It is a common mistake to stop one step too early.
twists:
  - change: Two keys work, for example 0 and 7, and you want the smallest number.
    then: Search in waves over the remainders, and try the smaller digit first. The first way to 0 is the smallest number.
  - change: The number has to end with a given digit.
    then: Only accept remainders 0 after this digit. The remainder and the last digit together form the state.
  - change: You want the remainder of the number with 10^18 equal digits.
    then: You cannot walk that far. Double the length again and again, as in fast powers.
practice:
  name: Smallest Integer Divisible by K
  url: https://leetcode.com/problems/smallest-integer-divisible-by-k/
bug:
  hints:
    - In the samples, the answer is smaller than k, or there is none.
    - The key is 1, and k is 3. Which number do you need? How many digits does it have?
  broken: 'for (let presses = 1; presses < k; presses++) {'
  fixed: 'for (let presses = 1; presses <= k; presses++) {'
  why: The answer can be exactly k. The broken line gives up one step too early.
---
An old calculator is nearly broken. Of all the digit keys, only the key with the digit `d` still works.

You want to type a number that is a multiple of `k`. You can only press this one key, as often as you like, and the display has room for any number of digits. So with the key `4`, you can type `4`, `44`, `444` and so on.

How often do you have to press the key at least?

## Input

The first line has `d` and `k`.

## Output

Print the smallest number of key presses, or `-1` if it is not possible.

## Limits

- `1 ≤ d ≤ 9`
- `1 ≤ k ≤ 1,000,000`
