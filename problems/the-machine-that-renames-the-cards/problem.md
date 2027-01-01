---
title: The machine that renames the cards
level: hard
topic: tries
added: 2027-01-01T20:18:00+06:00
summary: A machine changes the numbers on all cards at once with XOR. Which is the smallest number that is missing?
time: 2
memory: 256
samples: 2
notes:
  - With XOR 1, the cards 0, 1 and 3 become 1, 0 and 2. The smallest missing number is 3. With XOR 2 after that, they become 3, 2 and 0, and 1 is missing.
  - XOR 0 changes nothing. The number 0 is not on any card. After XOR 5, the cards 5 and 2 become 0 and 7, so 1 is missing.
hints:
  - Changing all cards for each question is too slow. Two changes with x and y are the same as one change with which number?
  - So you have the first cards and one number s. You look for the smallest v so that v XOR s is not on a card. Decide v from its largest binary digit on. When can this digit be 0?
  - Put all card numbers into a tree of binary digits, and count the different numbers below each place. If the half that belongs to the digit 0 is not full, something is missing there. Otherwise go to the other half.
quiz:
  options: [bits, hashing, segment-trees]
  tell: >-
    Numbers are compared digit by digit in binary, and a whole half can be skipped if it is full. A tree of binary digits with counts shows this at once.
thinking:
  limits: >-
    There are up to 200,000 cards and 200,000 changes. Changing all cards each time takes 40,000,000,000 steps. With the tree, each answer needs 18 steps, one for each binary digit.
  slow: >-
    Change all cards, put them into a set, and count up from 0 until a number is missing.
  pattern: >-
    XOR with s only swaps the two halves at some levels of the tree. The tree itself stays as it is, and only the way down changes.
  build: >-
    Keep the XOR of all changes so far in s. Build the tree once. Each place knows how many different card numbers lie below it. To answer, start at the top. On each level, first look at the half where the digit of v would be 0. This is the half whose digit is the same as the digit of s. If this half is full, go to the other one, and add the value of this digit to v. At the bottom, v is the answer.
  corners: >-
    The same number can be on several cards, but it fills only one place. The changes add up, so an old change is never undone. There are 262,144 possible numbers and fewer cards, so something is always missing.
complexity:
  time: O((n + q) × d)
  space: O(2ᵈ)
  why: Here d is 18, the number of binary digits. Each card and each question takes one way through the tree.
method:
  name: Go down and skip the full half
  spot:
    - All numbers are changed by the same XOR
    - The smallest missing number is asked
    - There are many questions
  steps:
    - Keep the XOR of all changes.
    - Count different numbers in a tree of digits.
    - On each level, try the half for the digit 0.
    - If it is full, take the other half.
  why: >-
    A number v is missing after all changes exactly when v XOR s is on no card at the beginning. All numbers v whose first digits are fixed belong to one place in the tree, where these digits are changed by s. If the half for the digit 0 is not full, at least one number there is missing, and every number in it is smaller than every number in the other half. So the answer is there. If the half is full, nothing is missing in it, and the answer must be in the other half. At the top, something is missing, and each step keeps this true. So the walk ends at the smallest missing number.
ways:
  - name: Change all cards each time
    time: O(q × n)
    note: Simple, but far too slow. Good for testing.
  - name: List of all missing numbers in a tree
    time: O((2ᵈ + q) × d)
    note: Put the numbers that are not on cards into the tree, and look for the smallest XOR with s. This gives the same answers.
  - name: Tree of digits with counts
    time: O((n + q) × d)
    note: One walk from the top to the bottom for each question.
tips:
  - If all items are changed in the same way, keep the change in one number and leave the items alone.
  - A full tree of digits needs no links. The children of place i are 2 × i and 2 × i + 1.
  - XOR with s keeps different numbers different. So counts of different numbers never change.
twists:
  - change: Cards are added and removed between the questions.
    then: Keep how many cards have each number, and change the counts on the way up when a number appears or disappears.
  - change: The second smallest missing number is asked too.
    then: Count the missing numbers in each half, and look for the k-th one as in a search tree.
  - change: A question asks for the smallest number that is on a card.
    then: Go to the half for the digit 0 if it holds any card at all.
practice:
  name: Vitya and Strange Lesson
  url: https://codeforces.com/problemset/problem/842/D
bug:
  hints:
    - In the samples, no number is on two cards.
    - Suppose there are two cards with the number 0 and none with 1. How many numbers from 0 to 1 are there on the cards? What does the broken code count?
  broken: 'for (const card of cards) counts[card + SIZE] = counts[card + SIZE] + 1'
  fixed: 'for (const card of cards) counts[card + SIZE] = 1'
  why: A half is full only if each of its numbers is on a card. The broken line counts equal cards several times, so a half can look full although a number is missing.
---
There are `n` cards on a table, and each one has a number. Several cards can have the same number.

A machine can change all cards at once. You type in a number `x`, and each card number `c` becomes `c XOR x`. To compute XOR, write both numbers in binary. The result has a `1` at each place where exactly one of them has a `1`.

You use the machine `q` times. The changes stay, so each one works on the numbers from before. After each change, find the smallest whole number from `0` on that is not on any card.

## Input

The first line has `n` and `q`. The second line has the `n` card numbers. The third line has the `q` numbers that you type in, in order.

## Output

Print `q` numbers on one line, the smallest missing number after each change.

## Limits

- `1 ≤ n, q ≤ 200,000`
- all card numbers and typed numbers are from `0` to `262,143`
