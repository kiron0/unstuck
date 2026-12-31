---
title: A mild day after the heat
level: medium
topic: stacks
added: 2026-12-31T18:21:00+06:00
summary: Find a cold day, a later hot one and, after that, one in between. Does the old weather book have three such days?
time: 2
memory: 256
samples: 2
notes:
  - In the first book, days with 2, 9 and 5 degrees fit. In the second one, it only gets warmer, so no day after the hot one is colder than it.
  - After the 8, all days are colder than every day before it, so there is no cold day at the start.
hints:
  - Fix the hot day in the middle. Which cold day before it is the best choice? And which day after it would you like to have?
  - Now go through the book from the last day to the first one. You want to know the warmest day that already has a warmer day before it. Why is one such number enough?
  - Keep a stack of the days that are still waiting for a warmer day before them. When a new day comes, take off all colder ones. The warmest one ever taken off is your mild day. As soon as a day is colder than this one, the answer is yes.
quiz:
  options: [two-pointers, binary-search, greedy]
  tell: >-
    Days wait until a warmer one appears on their other side. The last ones that wait are always the coldest, so they leave from the top of a pile.
thinking:
  limits: >-
    There are up to 10 books with 100,000 days each, so trying all three days is hopeless, and even all pairs are too many. One walk through each book is fine.
  slow: >-
    Try each group of three days. A better way is to fix the hot day, take the coldest day before it, and look at all later days. This still takes n² steps.
  pattern: >-
    If you walk backwards, the hot day and the mild day are known before the cold one. For the cold day, only the temperature of the mild day matters, and warmer is better. So you keep the best mild day that already has its hot day.
  build: >-
    Start at the last day, with an empty stack and no mild day. For each day, first check if it is colder than the best mild day. If yes, print yes. Otherwise take all colder days from the stack. The last one of them is the warmest, and it is the new best mild day. Then put the day itself on the stack.
  corners: >-
    All three temperatures must be different, so days with the same temperature stay on the stack. Temperatures can be below zero, so do not start with 0 as the mild day. A book with one or two days is always a no.
complexity:
  time: O(n)
  space: O(n)
  why: Each day is put on the stack once and taken off at most once.
method:
  name: Walk backwards with a stack of waiting items
  spot:
    - Three items in a fixed order of places
    - Their sizes follow another order
    - One of them only has to be as large as possible
  steps:
    - Choose the direction in which the hardest item comes last.
    - Keep items that still wait for a larger one.
    - A larger item takes them off, and this makes a pair.
    - Remember only the best pair.
  why: >-
    A day is taken off exactly when a warmer day appears before it in the book. So every value of the mild day has a real hot day, and when a colder day comes, all three are found. The other way round, suppose that three fitting days exist. When the walk reaches the hot day, the mild day is still on the stack or was taken off before. If it is still there, it is taken off now. So from this moment on, the best mild day is at least as warm as the one of the three. The cold day is colder than that, so the answer is yes at this day or earlier. The stack is always sorted, with the coldest day on top, because all colder days leave before a new day is put on it.
ways:
  - name: All groups of three
    time: O(n³)
    note: Follows the rule word for word. Good for testing.
  - name: Coldest day before, all days after
    time: O(n²)
    note: Fix the hot day. The coldest earlier day is known from a running minimum.
  - name: Sorted set of later days
    time: O(n log n)
    note: For each hot day, look for the smallest later value above the coldest earlier one. Easy to think of, but it needs a sorted set.
  - name: Stack from the back
    time: O(n)
    note: One walk, one stack and one number.
tips:
  - Try both directions. Often two of three conditions can be settled first if you start from the other end.
  - If a condition only asks for something larger, keep the largest candidate and forget the others.
  - Decide what happens with equal values before you write the loop. Here they must not take each other off.
twists:
  - change: You also want to know the places of the three days.
    then: Store the places on the stack, and remember the place of the hot day together with the mild one.
  - change: You want the number of all such groups of three.
    then: For each hot day, count smaller days before it and pairs with a Fenwick tree. It is easier to count all groups in which the first day is the coldest, and take away the ones that get warmer twice.
  - change: The mild day has to come before the hot one.
    then: This is a rising group of three. Two numbers are enough for it, the coldest day and the best second one.
practice:
  name: 132 Pattern
  url: https://leetcode.com/problems/132-pattern/
bug:
  hints:
    - In the samples, no temperature appears twice in the same book.
    - A book has the days 1, 3 and 3. What happens to the last day when the walk comes to the second one?
  broken: 'while (waiting.length && waiting[waiting.length - 1] <= degrees) mild = waiting.pop()!'
  fixed: 'while (waiting.length && waiting[waiting.length - 1] < degrees) mild = waiting.pop()!'
  why: With the wrong sign, a day takes off another one with the same temperature. Then the hot day and the mild day are equally warm, and this does not count.
---
In an attic, you find some old weather books. Each book has the temperature at noon for a number of days in a row.

You are looking for a special kind of weather. First there is a cold day. Some time later there is a hot day. And some time after that, there is a mild day, which is warmer than the cold day, but colder than the hot one. There can be any number of other days between them.

For each book, find out if there are three such days.

## Input

The first line has `t`, the number of books. Two lines follow for each book. The first one has `n`, and the second one has `n` temperatures in the order of the days.

## Output

For each book, print `yes` or `no` on its own line.

## Limits

- `1 ≤ t ≤ 10`
- `1 ≤ n ≤ 100,000`
- each temperature is a whole number from `-1,000,000,000` to `1,000,000,000`, because some of these books are from other planets
