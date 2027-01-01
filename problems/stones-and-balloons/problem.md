---
title: Stones and balloons
level: medium
topic: number-theory
added: 2027-01-01T09:24:00+06:00
summary: Weights 1, 4, 16 and so on pull down, and 2, 8, 32 and so on lift up. Find the set with a given total.
time: 1
memory: 256
samples: 2
notes:
  - The stones with 4 and 1 are on the hook, and the balloon with 2 is not. So the total is 4 + 1 = 5.
  - The stones with 16 and 4 give 20.
hints:
  - Only one thing has an odd number. So when do you need the stone with 1?
  - You need it exactly if the wanted number is odd. Take it away. What is left is even, and all other things are even too. Can you make the rest smaller?
  - Divide the rest by -2. The balloon with 2 becomes a stone with 1, the stone with 4 becomes a balloon with 2, and so on. So it is the same task again with a smaller number. Stop at 0.
quiz:
  options: [bits, greedy, bitmask-dp]
  tell: >-
    Each thing is used once or not at all, and the weights are powers of one number. So you look for the digits of a number in an unusual base.
thinking:
  limits: >-
    The number can be as large as 1,000,000,000,000,000, in both directions. Each step halves it, so there are only about 50 steps. Trying all sets would be far too much.
  slow: >-
    Try all sets of the first few things, and compare the total.
  pattern: >-
    The weights are 1, -2, 4, -8 and so on, the powers of -2. Each one is used 0 times or once. So the answer is the number written in base -2. The digits come out one after another with remainders, as in any other base.
  build: >-
    While the number is not 0, look if it is odd. If it is, the digit is 1, and you subtract 1. Otherwise, the digit is 0. Then divide by -2. The digits come from the smallest thing to the largest one, so turn them around at the end.
  corners: >-
    For 0, print a single 0. Negative numbers work too. But be careful with remainders. In many languages, -3 divided by 2 has the remainder -1, and the digit must still be 1.
complexity:
  time: O(log n)
  space: O(log n)
  why: Each step makes the number about half as large.
method:
  name: Take the last digit, then divide by the base
  spot:
    - A sum of different powers of one number
    - Each power is used at most once
    - The signs of the powers change
  steps:
    - Find the last digit from the remainder.
    - Subtract it, so that the rest can be divided.
    - Divide by the base, here by -2.
    - Repeat until nothing is left, and turn the digits around.
  why: >-
    All weights except 1 are even. So the stone with 1 is needed exactly if the number is odd, and there is no choice. After this, the rest is an even number, and it must be made from the other weights. Each of them is -2 times the weight before. So if you divide everything by -2, you get the old task with a smaller number. Again, there is no choice for the next thing. That is why there is at most one answer. It also ends, because the number gets closer to 0 each time. Only 1 and -1 need a closer look. From 1, you get 0. From -1, you subtract 1 and get -2, then 1, then 0. So for each whole number, there is exactly one set.
ways:
  - name: Try all sets
    time: O(2^k)
    note: With the first k things. Good for testing small numbers.
  - name: Digit by digit
    time: O(log n)
    note: A few lines, and it works for every base.
  - name: One formula
    time: O(1)
    note: Let m be a number whose binary digits are 1 at all balloons, so 101010 and so on. Then the answer is the normal binary form of (n + m) XOR m, if m is large enough.
tips:
  - When you divide by something negative, always choose the digit first, so that the division has no remainder.
  - Check what the remainder of a negative number is in your language. In Python it is never negative here, but in TypeScript and C++ it can be.
  - Test the small numbers -3 to 3 by hand. They show nearly every mistake.
twists:
  - change: The weights are 1, 3, 9 and so on, and each one can go on either side of a scale.
    then: Each digit is now -1, 0 or 1. If the remainder by 3 is 2, take the digit -1 and add 1 to the rest.
  - change: There are two stones of each size and two balloons of each size.
    then: Then there can be several answers. Ask for the one with the fewest things, and decide with a small table from the smallest size on.
  - change: You want to know how many numbers can be made with the first k things.
    then: All 2^k sets give different totals, and these fill one range without gaps.
practice:
  name: Base -2 Number
  url: https://atcoder.jp/contests/abc105/tasks/abc105_c
bug:
  hints:
    - In the samples, no step ends at an odd number below 0.
    - Play the number 3. After the first step, what is left, and which remainder does your language give for it?
  broken: 'const digit = rest % 2'
  fixed: 'const digit = Math.abs(rest % 2)'
  why: For an odd number below 0, the remainder is -1. But a thing is either on the hook or not, so the digit has to be 1.
---
A strange shop sells stones and balloons for a hook that hangs on a spring. The things are made in different sizes, and there is exactly one of each size:

- a stone that pulls down with `1`
- a balloon that lifts up with `2`
- a stone that pulls down with `4`
- a balloon that lifts up with `8`
- and so on, always twice as strong and in the other direction

If you hang some things on the hook, their effects are added. Stones count as plus, and balloons count as minus. For example, the stone with `4` and the balloon with `2` give `4 - 2 = 2` together.

Which things do you have to hang up so that the total is exactly `n`? There is always exactly one answer.

## Input

The first line has the number `n`.

## Output

Print the answer as a row of digits. Begin with the largest thing that you use and go down to the smallest thing of the shop, the stone with `1`. Write `1` for each thing on the hook and `0` for each one that is not used. If you need nothing at all, print `0`.

## Limits

- `-1,000,000,000,000,000 ≤ n ≤ 1,000,000,000,000,000`
