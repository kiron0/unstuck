---
title: Change at the carousel
level: easy
topic: greedy
added: 2026-12-31T06:20:00+06:00
summary: A ride costs 5, and people pay with 5, 10 or 20. The cash box starts empty. For how many people does the change last?
time: 1
memory: 256
samples: 2
notes:
  - The fourth person gets a 10 and a 5 back. When the last person pays with a 10, there is no 5 left.
  - Everyone can ride. For the 20, there are enough notes in the box.
hints:
  - Which notes can you ever use as change? Is there anything to decide for a 10?
  - For a 20, you have to give back 15. There are two ways to do this. Which notes would you rather keep for later?
  - A 10 only helps with a 20, but a 5 helps with everything. So give back a 10 and a 5 if you can, and three notes with 5 only if there is no 10.
quiz:
  options: [dynamic-programming, queues, backtracking]
  tell: >-
    There is a small choice at each step, and one of the options is never worse for the future.
thinking:
  limits: >-
    There are up to 200,000 people. You need a few steps for each one, and you cannot try both ways of giving change again and again.
  slow: >-
    For every 20, try both ways and go on with each of them. With many such notes, the number of cases doubles again and again.
  pattern: >-
    Compare two cash boxes with the same amount of money. The one with more small notes can do everything that the other one can, and maybe more. So keep small notes as long as possible.
  build: >-
    Count only the notes with 5 and with 10, because a 20 is never given back. For a 5, add it. For a 10, give back a 5. For a 20, give back a 10 if there is one and fill up the rest with 5. If the notes are not enough, stop and print how many people had a ride before.
  corners: >-
    The first person may already pay with a 10 or a 20, and then the answer is 0. If the change lasts for all, the answer is n. After someone cannot get change, the ride stops, even if later people have the right amount.
complexity:
  time: O(n)
  space: O(1)
  why: Each person takes a fixed number of steps, and only two counts are stored.
method:
  name: Give away what is least useful
  spot:
    - You pay from a stock that changes
    - Some parts of the stock fit everywhere
    - Other parts fit only in some cases
  steps:
    - List what each kind can be used for.
    - Use the least flexible kind first.
    - Keep the most flexible kind for later.
    - Stop when nothing fits.
  why: >-
    Suppose the best plan gives back three notes with 5 at some moment, although there is a 10. Change this plan and give back the 10 and one 5. Now the box has two more notes with 5 and one 10 less. From then on, copy the old plan. If it uses this 10 later, it is as part of the change for a 20, and there you can use the two notes with 5. So the new plan works for at least as many people. If you repeat this, you get exactly the plan that always gives the 10 first.
ways:
  - name: Try both ways for each 20
    time: O(2ⁿ)
    note: Always right. Good for testing with few people.
  - name: Remember all possible cash boxes
    time: O(n²)
    note: The total is known, so a box is described by its number of 5s. You never need more than a list of these numbers.
  - name: Always give the 10 first
    time: O(n)
    note: Two counts and a few comparisons.
tips:
  - If you are not sure about a greedy choice, ask what the other choice could do better later. If the answer is nothing, you are done.
  - The notes with 20 are never useful as change, so you do not have to count them.
  - Check the stock before you take something out, or the counts get below zero.
twists:
  - change: The people may be put in another order.
    then: Let everyone with a 5 go first, then those with a 10, and then those with a 20.
  - change: The notes are 5, 10, 20 and 50.
    then: The same rule works, with the largest fitting note first, because 5 goes evenly into 10, and 10 into 20. A 50 is never given back.
  - change: The box starts with some money.
    then: Begin with these counts. Nothing else changes.
practice:
  name: Lemonade Change
  url: https://leetcode.com/problems/lemonade-change/
bug:
  hints:
    - In the samples, it makes no difference which notes are given back for a 20.
    - The box has three notes with 5 and one with 10. Someone pays with a 20, and the next person with a 10. What happens?
  broken: 'const tensBack = fives >= 3 ? 0 : 1'
  fixed: 'const tensBack = tens > 0 ? 1 : 0'
  why: The broken line gives back three notes with 5 whenever it can. These are the only notes that help the next person with a 10. The note with 10 stays in the box, where it is of little use.
---
A ride on the carousel costs 5. People stand in a line, and each one buys one ride. They pay with one note of 5, 10 or 20.

The cash box is empty at the beginning. Each person must get the right change at once, from the notes that are in the box. If this is not possible for someone, the carousel closes for the day.

You decide which notes are given back. For how many people does it work at most?

## Input

The first line has `n`. The second line has `n` numbers, the notes in the order of the line.

## Output

Print the largest number of people who can have a ride.

## Limits

- `1 ≤ n ≤ 200,000`
- each note is `5`, `10` or `20`
