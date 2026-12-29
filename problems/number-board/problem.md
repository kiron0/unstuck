---
title: Number board
level: hard
topic: bits
added: 2026-12-29T13:17:00+06:00
summary: Each button flips some lamps on a board. What is the largest number it can show, and how many numbers are possible?
time: 2
memory: 256
samples: 2
notes:
  - The buttons flip the lamps of 4, 1 and 5. The third one does the same as the first two together. The board can show 0, 1, 4 and 5.
  - With one button, the board shows 0 or 6.
hints:
  - Pressing a button twice changes nothing. So a result only depends on which buttons you press once. How do you combine two buttons?
  - Some buttons are useless, because others together do the same. Can you replace all buttons by a small set that reaches the same numbers, with at most one button for each lamp?
  - Give each kept button its own highest lamp. When a new button comes, clear its highest lamp with the button that owns this lamp, and go on. If nothing is left, the button was useless. If a lamp has no owner yet, the rest becomes the owner.
quiz:
  options: [heaps, two-pointers, graphs]
  tell: >-
    Lamps are switched on and off, and doing something twice cancels it. That is XOR on binary numbers.
thinking:
  limits: >-
    There are up to 200,000 buttons, but only 30 lamps. So the number of buttons cannot matter much, and 200,000 × 30 steps are fine.
  slow: >-
    Collect all numbers that can be reached, button by button. There can be more than a billion of them.
  pattern: >-
    XOR works like adding rows of zeros and ones. As with equations, you can bring the rows into steps, so that each row begins at its own place. There are at most 30 such rows, and they reach the same numbers as all buttons. This is called a XOR basis.
  build: >-
    Keep an array with one place for each lamp. For each button, take its highest lamp. If the place is empty, store the number there and stop. If not, XOR the number with the stored one, which removes this lamp, and go on with the next highest one. For the largest number, start with 0 and go through the lamps from the highest to the lowest. Use a stored number if it makes the result larger. For r stored numbers, there are 2 to the power of r different results.
  corners: >-
    The number 0 is always possible, because you can leave the board as it is. A button that turns into 0 is useless and is not stored. For the largest number, do not simply use all stored numbers, because one of them can switch off a lamp that is already on.
complexity:
  time: O(n × b)
  space: O(b)
  why: Here b is the number of lamps. Each button is cleared at most once for each lamp.
method:
  name: A XOR basis
  spot:
    - You choose any subset, and its members are combined with XOR
    - The largest result, the number of results, or whether some value is possible
    - There are many numbers, but they have few binary digits
  steps:
    - Keep at most one number for each highest digit.
    - Clear a new number from the top with the stored ones.
    - Store what is left under its highest digit, or drop it if it is 0.
    - Answer all questions with the stored numbers only.
  why: >-
    To replace a number by its XOR with a stored one does not change what can be reached, because the step can be undone. So the stored numbers reach the same results as all buttons. Now take two different choices of stored numbers. The largest number that is in only one of them has a highest lamp that no smaller stored number touches, so the results are different. That is why there are exactly 2 to the power of r results. For the largest number, the highest free lamp is worth more than all lower ones together, so each lamp can be decided at once.
ways:
  - name: Collect all results in a set
    time: O(n × number of results)
    note: Fine for up to about 20 lamps.
  - name: A XOR basis
    time: O(n × b)
    note: Works for many buttons, and buttons can be added later.
tips:
  - Go through the lamps from the top in both parts, when you store a number and when you build the answer.
  - The test for the largest number is short. Take the larger one of best and best XOR stored.
  - With 60 lamps, use 64 bit numbers in C++ and BigInt in TypeScript. The method stays the same.
twists:
  - change: Can the board show one given number?
    then: Clear the number with the stored ones. It is possible exactly when 0 is left.
  - change: In how many ways can you press the buttons to get this number?
    then: If it is possible, there are 2 to the power of n - r ways, because each useless button can be pressed or not.
  - change: What is the k-th smallest number?
    then: Clear the stored numbers with each other, so that each highest lamp appears in only one of them. Then read k in binary.
practice:
  name: XMAX
  url: https://www.spoj.com/problems/XMAX/
bug:
  hints:
    - In the samples, no kept button flips the highest lamp of another one.
    - A lamp is already on, and the next stored number would flip it. Should you use this number?
  broken: 'best = best ^ kept[lamp]'
  fixed: 'best = Math.max(best, best ^ kept[lamp])'
  why: The broken line uses each stored number. But if its highest lamp is already on, it switches this lamp off, and the result gets smaller.
---
A board has 30 lamps in a row and shows a number in binary. A lamp that is on is a 1, and a lamp that is off is a 0. At first, all lamps are off, so the board shows 0.

There are `n` buttons. Each button flips certain lamps. Lamps that were off go on, and lamps that were on go off. Each button is described by the number that the board shows if you press only this button once.

You can press the buttons as often as you like. What is the largest number that the board can show? And how many different numbers can it show?

## Input

The first line has `n`. The second line has `n` numbers, one for each button.

## Output

Print the largest number and the number of different numbers, on one line. The number `0` counts as well.

## Limits

- `1 ≤ n ≤ 200,000`
- each button is a number from `0` to `1,073,741,823`
