---
title: One shutter a day
level: medium
topic: bits
added: 2026-12-30T06:20:00+06:00
summary: Each day one shutter moves, and every pattern of open and closed windows comes once. When, and in which order?
time: 1
memory: 256
samples: 2
notes:
  - The days 0 to 7 look like 000, 001, 011, 010, 110, 111, 101 and 100. So on day 5 all shutters are open, 010 comes on day 3, and day 4 has 110.
  - With two windows, the days are 00, 01, 11 and 10.
hints:
  - Write down the eight patterns for three windows. Next to them, write the day as a binary number. Compare the first digits, then the second ones.
  - The first digit is the same in both. After that, a window is open exactly when the binary digit of the day differs from the digit before it. Why?
  - So the pattern is the day XOR the day moved right by one place. To go back, begin at the left and undo this digit by digit. Each digit of the day is the digit before it, changed if the window is open.
quiz:
  options: [heaps, union-find, strings]
  tell: >-
    All patterns of n windows are all numbers with n binary digits. The rule of the days acts on these digits, one place at a time.
thinking:
  limits: >-
    There are up to 30 windows, so there are more than a billion days, and up to 100,000 questions. You cannot write down the list.
  slow: >-
    Build the whole list. Take the list for one window less, and put it behind itself once more in the opposite order, with the new shutter open.
  pattern: >-
    The rule sounds complicated, but a single digit only depends on two digits of the day. This makes a short formula possible.
  build: >-
    For a day d, the pattern is d XOR (d >> 1). Write it with n digits and zeros in front. For a pattern p, the day is p XOR (p >> 1) XOR (p >> 2) and so on, until nothing is left.
  corners: >-
    Day 0 has only closed shutters, and the zeros in front must be printed. When you go back from a pattern to a day, always move the pattern itself and not the half-finished day.
complexity:
  time: O(q × n)
  space: O(q)
  why: Each question looks at each of the n digits a few times. Only the answers are stored.
method:
  name: One change per step
  spot:
    - Go through all sets, and neighbours may differ in one item only
    - A list is made from a smaller list and its mirror image
    - Numbers and patterns belong together one to one
  steps:
    - Write numbers and patterns below each other in binary.
    - Find out on which digits a digit of the pattern depends.
    - Turn this into one line with XOR and shifts.
    - Undo it from the highest digit down.
  why: >-
    In the second half of the days, the first shutter is open, and the others run through the shorter list backwards. The day number backwards means that all digits behind the first one are turned over. So for the second window, a 1 in front turns the digit over, which is exactly XOR with the digit before. Then the same thought holds for the shorter list. So each window shows the XOR of its digit and the digit before it. Going back, the first digit is known, and each next one follows from it.
ways:
  - name: Write down the whole list
    time: O(2^n)
    note: Good for up to about 20 windows, and good for finding the rule.
  - name: Follow the halves
    time: O(q × n)
    note: At each window, decide if the day is in the first or second half. In the second half, count the day from the end. No formula is needed.
  - name: XOR with the moved number
    time: O(q × n)
    note: One line for the pattern, and one short loop for the day.
  - name: Moves by 1, 2, 4, 8 and 16
    time: O(q × log n)
    note: For the way back, p ^= p >> 1, then p ^= p >> 2, then p ^= p >> 4 and so on.
tips:
  - This order of numbers has a name, the Gray code. It is used in sensors that turn, because a small error in reading changes the number by one step only.
  - If you search a rule for bits, a small table in binary often shows it at once.
  - On day d, the shutter that moves belongs to the lowest 1 in the binary number d.
twists:
  - change: Which shutter moves from day d - 1 to day d?
    then: Count the zeros at the end of d in binary. This many windows are to the right of it.
  - change: You want to try all sets of 25 things, and adding or removing a thing is easy.
    then: Go through them in this order. Then each new set needs only one small change.
  - change: Each window has three positions in place of two.
    then: The same idea works with numbers in base 3. Take differences modulo 3 in place of XOR.
practice:
  name: Gray Code
  url: https://cses.fi/problemset/task/2205
bug:
  hints:
    - In the samples, there are at most three windows.
    - There are four windows, and only the first one is open. By how much do you have to move the pattern in each step, and which number do you move?
  broken: 'day ^= day >> shift'
  fixed: 'day ^= picture >> shift'
  why: The broken line moves the half-finished day and not the pattern. After the first step, some digits then count twice and cancel out.
---
A house has `n` windows in a row, and each one has a shutter. An open shutter is written as `1` and a closed one as `0`. On day `0`, all shutters are closed.

The owner wants the front of the house to look different each day, but only wants to move one shutter a day. So there is a plan, which is made like this.

- With one window, the shutter is closed on day `0` and open on day `1`.
- With more windows, the first shutter stays closed at first, and the others follow the plan for one window less. When this is finished, the first shutter opens. Then the others go through the same plan backwards.

In this way, each of the `2^n` patterns comes exactly once.

What does the house look like on a certain day? And on which day do you see a certain pattern?

## Input

The first line has `n` and `q`. Each of the next `q` lines is a question.

- `1 d` asks for the pattern on day `d`.
- `2 p` asks for the day with the pattern `p`, which is given with `n` digits.

## Output

Print the answer to each question on its own line. A pattern has `n` digits.

## Limits

- `1 ≤ n ≤ 30`
- `1 ≤ q ≤ 100,000`
- `0 ≤ d < 2^n`
