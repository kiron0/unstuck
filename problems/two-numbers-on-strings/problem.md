---
title: Two numbers on strings
level: easy
topic: linked-lists
added: 2026-12-31T07:20:00+06:00
summary: Two long numbers hang on strings of beads, with the ones first. Add them up bead by bead.
time: 1
memory: 256
samples: 2
notes:
  - The first number is 253 and the second one is 48. The sum is 301, and it is written with the ones first.
  - The numbers are 0 and 7.
hints:
  - How do you add two numbers on paper? At which end do you begin?
  - You begin with the ones, and these are the first beads. So walk along both strings at the same time. What do you have to remember from one step to the next?
  - Only the 1 that you carry. In each step, add both digits and this carry. Write down the last digit of the result, and carry the rest. Go on until both strings and the carry are finished.
quiz:
  options: [stacks, two-pointers, strings]
  tell: >-
    Each bead only knows the next one. You can walk forward but not jump, and this order fits the task exactly.
thinking:
  limits: >-
    There can be 200,000 beads, so the numbers have far more digits than any number type can hold. You have to work digit by digit, and one walk is enough.
  slow: >-
    Collect the digits, build one huge number from each string, and add them. This needs a type for long numbers, and turning long texts into numbers takes much more time than adding.
  pattern: >-
    When you add two digits and a carry, the result is at most 9 + 9 + 1 = 19. So the carry is never larger than 1, and it is all you need from earlier digits.
  build: >-
    Hold one place on each string, and a carry that starts with 0. In each round, begin with the carry. If there is still a bead on a string, add its digit and go to the next bead. Write down the remainder after dividing by 10, and carry 1 if the sum was 10 or more. Stop when both strings have ended and there is no carry.
  corners: >-
    The strings can have different lengths, so one can end much earlier. After the last beads, a carry can still be left, and then the sum has one more digit. The number 0 is a single bead.
complexity:
  time: O(n)
  space: O(n)
  why: Each bead is visited once. The space is for the digits of the sum.
method:
  name: Walk along two chains with a carry
  spot:
    - Two chains are read side by side
    - They can have different lengths
    - Something small goes over to the next step
  steps:
    - Hold a place on each chain.
    - Take what is there, or nothing if a chain has ended.
    - Write down the result of this step.
    - Go on while anything is left.
  why: >-
    After each step, the written digits and the carry together are exactly the sum of the parts that you have read. The carry stands for one unit of the next place, and there it is added. So nothing is lost. When both strings have ended, the only thing that can be left is the carry, and the loop writes it down as the last digit.
ways:
  - name: Turn both into long numbers
    time: O(n²)
    note: Two lines with BigInt or in Python, but slow for very long numbers. Good for testing.
  - name: Fill the shorter one with zeros
    time: O(n)
    note: Then both have the same length, and the loop is simpler. It needs an extra walk to count.
  - name: One walk with a carry
    time: O(n)
    note: Handles different lengths by itself.
tips:
  - Write one loop with all three conditions. Extra loops for the rest of each string are longer and easier to get wrong.
  - The place 0 with the digit 0 and the next place 0 can stand for the end of a string. Then you need no checks at all.
  - Always test with 9 + 1 and with 999 + 1.
twists:
  - change: The first bead is the highest digit.
    then: Turn both strings around first, or put the digits on two piles and take them from the top.
  - change: The numbers are multiplied.
    then: Add up the products of all pairs of digits for each place, and do the carries at the end.
  - change: The numbers are written in binary.
    then: Replace the 10 by a 2. Everything else stays.
practice:
  name: Add Two Numbers
  url: https://leetcode.com/problems/add-two-numbers/
bug:
  hints:
    - In the samples, the sum is never longer than the longer number.
    - What is 5 + 5? How many digits does the program print?
  broken: 'while (one || other) {'
  fixed: 'while (one || other || carry) {'
  why: The broken line stops as soon as both strings have ended. If there is still a carry, the highest digit of the sum is missing.
---
On a table, there are `n` beads with the numbers 1 to `n`. Each bead shows a digit. The beads hang on two strings, and each string stands for a number.

The strings are a bit unusual. The first bead shows the ones, the next one the tens, and so on. From each bead, you can only find the next one on the same string.

Add the two numbers. Write the sum in the same way, with the ones first.

## Input

The first line has `n`, the number of the first bead on the first string, and the number of the first bead on the second string.

Each of the next `n` lines is about one bead, in the order from 1 to `n`. It has the digit on this bead and the number of the next bead on the same string, or `0` if it is the last one.

Every bead is on exactly one string. The last bead of a string does not show a 0, unless it is the only one on it.

## Output

Print the digits of the sum on one line, beginning with the ones.

## Limits

- `2 ≤ n ≤ 200,000`
