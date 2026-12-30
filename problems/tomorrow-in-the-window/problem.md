---
title: Tomorrow in the window
level: medium
topic: greedy
added: 2026-12-30T04:20:00+06:00
summary: A shop puts the same numbers into its window in a new order each day. You see today's order. What comes tomorrow?
time: 1
memory: 256
samples: 2
notes:
  - The 2 becomes a 3, which is the smallest step up at this place. Behind it, the other numbers stand from small to large.
  - This is the last of all orders, so tomorrow it begins again with the first one.
hints:
  - Tomorrow's row must be larger than today's, but only by as little as possible. Should it change at the front or at the back?
  - Look at the end of the row. If the last numbers only fall, can you make this part larger by moving its numbers around?
  - You cannot. So go from the back to the front until a number is smaller than its right neighbour. This is the place that must grow. Which number should come here, and how do you arrange the rest?
quiz:
  options: [graphs, heaps, fenwick-trees]
  tell: >-
    You want the smallest change upwards. So keep the front as long as possible, and make each choice behind it as small as possible.
thinking:
  limits: >-
    There are up to 200,000 numbers. Already 20 different numbers have more than two quintillion orders, so you cannot list them.
  slow: >-
    Make all orders, sort them, and take the one behind today's.
  pattern: >-
    The front of a row weighs more than everything behind it. To grow as little as possible, change as far back as you can, and take the smallest step there.
  build: >-
    Go from the back to the front to the first number that is smaller than its right neighbour. Behind it, all numbers fall or stay equal. In this part, look from the back for the first number that is larger, and swap the two. Then turn the part behind the place around, so that it goes from small to large. If there is no such place at all, turn the whole row around.
  corners: >-
    Equal numbers are the danger. The new number must be really larger, or the row does not grow. With only one number, or only equal numbers, tomorrow looks like today. After the swap, the part behind still falls, so turning it around is enough and no sorting is needed.
complexity:
  time: O(n)
  space: O(n)
  why: You walk from the back to the front twice, and turn one part around once.
method:
  name: The smallest step up
  spot:
    - The next larger order of the same items
    - The next larger number with the same digits
    - Go through all orders one after another
  steps:
    - Find the falling part at the end.
    - Take the number in front of it.
    - Swap it with the smallest larger number behind it.
    - Turn the falling part around.
  why: >-
    A part that only falls is already the largest order of its numbers. So the row cannot grow by changes inside this part, and the number in front of it must change. This number has to grow, because everything before it stays the same. A larger number behind it exists, which is at least its right neighbour. The smallest one that is larger gives the smallest step. After that, the rest may be anything, and the smallest order of the rest is from small to large. The swap keeps the part falling, because the old number is put exactly where it fits.
ways:
  - name: Make all orders
    time: O(n! × n)
    note: Good for checking with up to 7 numbers.
  - name: Find the place, sort the rest
    time: O(n log n)
    note: Take the smallest larger number, and sort what is left. No thoughts about swaps are needed.
  - name: Swap and turn around
    time: O(n)
    note: The usual way. Many languages have it built in, like next_permutation in C++.
tips:
  - Try the row 1 3 2 by hand, then 1 1 2, then 2 2 1 1. These cover nearly everything.
  - If you go through all orders in this way, equal numbers cause no doubles. Each different row comes once.
  - On average over all orders, only a few numbers at the end change. So one step is usually very quick.
twists:
  - change: What was in the window yesterday?
    then: Do the same with larger and smaller exchanged. The part at the end must rise, and the new number is the largest smaller one.
  - change: What is in the window after a million days?
    then: Do not take single steps. Compute how many orders each choice at the front has, and find the row by its number.
  - change: You may only swap two neighbours each day.
    then: Then you want another list of all orders. There is a known one in which each step swaps two neighbours.
practice:
  name: Next Permutation
  url: https://leetcode.com/problems/next-permutation/
bug:
  hints:
    - In the samples, all numbers in a row are different.
    - Today the window shows 1 2 1. Which number comes to the front tomorrow?
  broken: 'while (row[other] < row[place]) other--'
  fixed: 'while (row[other] <= row[place]) other--'
  why: The broken line stops at an equal number. Then the swap changes nothing, and turning the end around makes the row smaller, not larger.
---
A shop has `n` big numbers made of wood and puts them into its window in a row. Some of them may be equal. Each day, the row is in a new order.

There is a system behind it. The shop has written down all different orders in a list, from the smallest to the largest. To compare two orders, look at the first place from the left where they differ. The one with the smaller number there comes first in the list. The shop takes one order after the other. After the last one, it begins again with the first one.

You stand at the window and look at today's row. What does it look like tomorrow?

## Input

The first line has `n`. The second line has the numbers in the window from left to right.

## Output

Print the numbers of tomorrow from left to right.

## Limits

- `1 ≤ n ≤ 200,000`
- each number is from `1` to `1,000,000`
