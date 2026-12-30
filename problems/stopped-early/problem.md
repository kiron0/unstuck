---
title: Stopped early
level: medium
topic: bits
added: 2026-12-30T00:20:00+06:00
summary: Each hiker signs in at every hut, but one hiker gave up on the way. Who was it, and how many huts did they reach?
time: 2
memory: 256
samples: 2
notes:
  - The hikers 5 and 9 signed in at all three huts. Hiker 12 reached only one.
  - There are two huts, and hiker 6 is the only one who was at just one of them.
hints:
  - With two huts, you could combine all numbers with "exclusive or", and all pairs would vanish. What do you have to do so that groups of three vanish?
  - Look at a single binary digit. Every hiker who finished adds k ones to it, or none. So what does the remainder by k tell you?
  - For each binary digit, count the numbers that have a 1 there. If the count is not a multiple of k, the hiker who stopped has a 1 in this digit.
quiz:
  options: [shortest-paths, binary-search, stacks]
  tell: >-
    Everything appears the same number of times, except one thing. Each binary digit can be counted on its own, and complete groups leave no trace in it.
thinking:
  limits: >-
    There are up to 300,000 notes. A map with a counter for each hiker would also be fast enough. But 30 counters are enough here, no matter how many hikers there are.
  slow: >-
    For each note, go through all notes and count how often the number appears. This takes 90 billion steps.
  pattern: >-
    You do not have to know who signed in where. Groups of k equal numbers should disappear, and a remainder by k does exactly this for each binary digit.
  build: >-
    Numbers up to a billion have 30 binary digits. For each digit, count the notes with a 1 there, and take the remainder by k. If it is 0, the wanted number has a 0 in this digit, and otherwise a 1. The number of huts is even easier. It is the remainder of n by k.
  corners: >-
    The remainder can be any number from 1 to k - 1, so compare it with 0, and not with 1. If only one hiker started, all notes are from the same person. The largest number needs digit 29, so do not stop too early.
complexity:
  time: O(30 × n)
  space: O(1)
  why: There are 30 passes over the notes, and each one needs a single counter.
method:
  name: Count each digit, forget the groups
  spot:
    - Everything appears exactly k times, except one thing
    - You want to use very little memory
    - The order does not matter
  steps:
    - Take one binary digit at a time.
    - Count the ones, and take the remainder by k.
    - Put the answer together from the digits with a remainder.
    - Find how often it appears from the total number.
  why: >-
    Fix one binary digit. A hiker who finished wrote the same number k times, so all these notes have the same digit. They add k or 0 to the count, and this does not change the remainder by k. The hiker who stopped wrote r notes, with r from 1 to k - 1. If their number has a 1 here, the remainder is r, which is not 0. If it has a 0 here, the remainder is 0. So each digit is decided on its own, and always correctly.
ways:
  - name: A map with counters
    time: O(n)
    note: Easy to write, and good if there is enough memory for all hikers.
  - name: Sort the notes
    time: O(n log n)
    note: Look for the only group that is shorter than k.
  - name: Count each digit
    time: O(30 × n)
    note: Needs almost no memory, and works for notes that come in one by one.
tips:
  - Exclusive or is the same idea for k = 2. It takes the remainder by 2 in all digits at once.
  - For k = 3, two numbers are enough to count all digits at the same time. One holds the digits seen once, and the other one those seen twice.
  - If the numbers can be negative, also look at the digit for the sign, and check how your language puts the number together again.
twists:
  - change: Two hikers stopped early, and k is 2.
    then: Combine everything with exclusive or, and split the notes by a digit in which the two differ.
  - change: You get the notes one by one, and must know the answer at the end.
    then: Keep 30 counters, and update all of them for each note.
  - change: One hiker signed in too often.
    then: Nothing changes, as long as the number of extra notes is not a multiple of k.
practice:
  name: Single Number II
  url: https://leetcode.com/problems/single-number-ii/
bug:
  hints:
    - In the samples, the hiker reached exactly one hut.
    - A hiker stopped after two of three huts. Which remainder does a digit have then?
  broken: 'if (ones % k === 1) hiker += 2 ** digit'
  fixed: 'if (ones % k > 0) hiker += 2 ** digit'
  why: The remainder is the number of huts that the hiker reached. The broken line only works if this number is 1.
---
A long trail leads past `k` huts. Every hiker has a number, and writes it into the guest book of each hut on the way. At the end of the summer, all books are copied into one long list, in no special order.

All hikers walked the whole trail, so their number is in the list exactly `k` times. Only one hiker stopped early. This hiker was at one hut at least, but not at all of them.

Which hiker was it, and how many huts did this hiker reach?

## Input

The first line has `n` and `k`. The second line has the `n` numbers in the list.

## Output

Print the number of the hiker who stopped early, and the number of huts that this hiker reached.

## Limits

- `1 ≤ n ≤ 300,000`
- `2 ≤ k ≤ 20`
- each number in the list is from `1` to `1,000,000,000`
