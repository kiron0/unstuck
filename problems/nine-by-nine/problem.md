---
title: Nine by nine
level: hard
topic: backtracking
added: 2026-12-29T18:17:00+06:00
summary: A number square has empty places. In how many ways can it be filled, so that no row, column or box repeats a digit?
time: 3
memory: 256
samples: 2
notes:
  - The top row needs a 3 and a 6. Both orders work, and each one fixes all other empty places.
  - An empty square can be filled in a huge number of ways.
hints:
  - For one empty place, which digits are still allowed? You need to look at one row, one column and one box.
  - Put in a digit, solve the rest in the same way, and take the digit out again. That works, but the order matters a lot. Which empty place should you fill first?
  - Always take the place with the fewest allowed digits. If there is a place without any, turn back at once. Store the used digits of each row, column and box as bits, so that this search is fast.
quiz:
  options: [heaps, prefix-sums, union-find]
  tell: >-
    Each place gets one of a few values, the rules touch many places, and there is no formula. So you must try, but in a clever way.
thinking:
  limits: >-
    With 60 empty places, there are 9 to the power of 60 fillings. So it only works if most of them are cut off very early.
  slow: >-
    Fill the places from left to right, and check the rules. For some squares, a mistake in the first row is noticed only near the end, after millions of steps.
  pattern: >-
    A place with one allowed digit is not a real choice, and a place without one ends the branch. So take the tightest place first. The search then branches as little as possible.
  build: >-
    Keep one number with 9 bits for each row, column and box. A bit is on if the digit is used. The allowed digits of a place are the bits that are off in all three numbers. In each call, look for the empty place with the fewest allowed digits. Try each one, set the bits, call again, and clear the bits. If there is no empty place, you have found one way. Stop as soon as there are more than 1,000.
  corners: >-
    The given digits can already break the rules, and then the answer is 0. Check this while you read them. When you clear a digit, clear it in all three numbers. An almost empty square has a huge number of ways, so you must stop the search in all calls.
complexity:
  time: exponential
  space: O(1)
  why: There is no good limit for the worst case. With the tightest place first, even hard squares need only some tens of thousands of calls.
method:
  name: The tightest place first
  spot:
    - A puzzle in which each place gets one of a few values
    - A choice at one place forbids values at others
    - Plain backtracking is right, but far too slow
  steps:
    - Store for each rule what is already used.
    - Find the open place with the fewest possible values.
    - Turn back if there is none, and otherwise try each value.
    - Undo each choice completely before the next one.
  why: >-
    Each open place must get a value at some point, so you may choose the order freely, and no way is lost or counted twice. If a place has two values left, the search splits into two parts. With a place of six values, it splits into six, and each of them still has to handle the tight place later. So the tight place first gives the smaller tree, and dead ends show up at the top.
ways:
  - name: From left to right, with a check of all rules
    time: exponential
    note: Short code. Fine for easy squares.
  - name: The same order, with stored bits
    time: exponential
    note: Each step is faster, but the tree stays as large.
  - name: The tightest place first
    time: exponential
    note: The tree is often a hundred times smaller.
  - name: Exact cover (dancing links)
    time: exponential
    note: Also looks for digits that have only one place left in a row. Good for much larger squares.
tips:
  - The box of a place is 3 × ⌊row / 3⌋ + ⌊column / 3⌋. Forgetting the 3 is the most common mistake.
  - Take the lowest bit with digits & -digits. This visits only the allowed digits.
  - If you need only one solution, return true through all calls as soon as it is found.
twists:
  - change: Print the filled square, if there is exactly one way.
    then: Keep a copy of the square when the first way is found.
  - change: Both long diagonals must also have different digits.
    then: Add two more numbers with bits. The rest stays the same.
  - change: Make a new puzzle with exactly one solution.
    then: Start with a filled square, and remove digits one by one, as long as the count stays 1.
practice:
  name: Sudoku Solver
  url: https://leetcode.com/problems/sudoku-solver/
bug:
  hints:
    - In the samples, the given digits follow all rules.
    - The same digit appears twice in one column, but in different rows. Is that already a mistake?
  broken: 'if (rows[row] & cols[col] & boxes[box] & digit) return 0'
  fixed: 'if ((rows[row] | cols[col] | boxes[box]) & digit) return 0'
  why: The broken line only notices a digit that is already used in the row, in the column and in the box at the same time. One of them is enough to break a rule.
---
A number square has nine rows and nine columns. Thick lines divide it into nine boxes with three rows and three columns each. Some places have a digit from `1` to `9`, and the others are empty.

You want to fill all empty places with digits. In the end, each row, each column and each box must have nine different digits.

In how many ways is that possible? If there are more than 1,000 ways, you do not need the exact number.

## Input

There are nine lines with nine characters each. A `.` is an empty place.

## Output

Print the number of ways. If there are more than 1,000, print `many`.

## Limits

- the given digits can already break the rules, and then there is no way
