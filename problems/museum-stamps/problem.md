---
title: Museum stamps
level: medium
topic: heaps
added: 2026-12-28T21:28:00+06:00
summary: Some museums cost money, others hand out vouchers. Collect the most stamps without ever running out of money.
time: 2
memory: 256
samples: 2
notes:
  - Skip the second museum. The money goes from 7 to 3, then to 5 and 2.
  - Nothing can be bought without money, so only the voucher at the end counts.
hints:
  - Every stamp counts the same. So when you must give one up, which one would you like to give up?
  - You do not have to know the future. Enter every museum, and when the money drops below zero, undo one earlier visit.
  - Undo the most expensive visit so far. Keep all visits in a heap with the highest price on top, so that you find it at once.
quiz:
  options: [dynamic-programming, binary-search, two-pointers]
  tell: >-
    You take everything and regret the worst choice when it stops working. The worst choice so far, again and again, is what a heap has on top.
thinking:
  limits: >-
    200,000 museums, and money up to a billion. A table over the money is impossible. A table over museums and stamps would have 40 billion fields.
  slow: >-
    For each museum and each number of stamps, store the most money you can have left. That is correct, but for every museum you update a whole row, and nearly all of it stays the same.
  pattern: >-
    All stamps are worth the same, only the prices differ. If a plan breaks, some visit has to go, and dropping the most expensive one leaves the most money. This is a greedy choice that you may correct later.
  build: >-
    Walk through the museums and always go in. Add the change to your money and put it into the heap. If the money is negative, take the lowest change out of the heap and give it back. The heap then holds the visits you keep.
  corners: >-
    One undo is always enough, because the money was fine before the last visit. The visit you undo can be the last one itself. A voucher is never undone, since undoing it would not help.
complexity:
  time: O(n log n)
  space: O(n)
  why: Every museum enters the heap once and leaves it at most once.
practice:
  name: Potions (Hard Version)
  url: https://codeforces.com/problemset/problem/1526/C2
bug:
  hints:
    - In the first sample, giving up either fee still leaves enough money. Make the money tighter.
    - Which visit does the code give up, and is that really the most expensive one?
  broken: if (money < 0) money -= visits.pop()!
  fixed: if (money < 0) money -= pop(visits)
  why: The broken line takes the last item of the array. In a heap only the top is special, so this can give up a cheap visit and keep an expensive one.
---
You walk down a street with `n` museums and pass each one once, in order. At each door you can go in or walk past. Every visit gives you one stamp.

Going in changes your money. Some museums charge an entry fee, others hand out a voucher that is worth money. You start with `s` coins, and your money must never drop below `0`. Find the highest number of stamps.

## Input

The first line has `n` and `s`. The second line has one number for each museum, the change to your money. A negative number is a fee.

## Output

Print the highest number of stamps.

## Limits

- `1 ≤ n ≤ 200,000`
- `0 ≤ s ≤ 1,000,000,000`
- Every change is between `-1,000,000,000` and `1,000,000,000`
