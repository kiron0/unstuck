---
title: Line up again
level: medium
topic: greedy
added: 2026-12-30T03:20:00+06:00
summary: People remember how many others in front of them were at least as tall. Put the whole line together again.
time: 1
memory: 256
samples: 2
notes:
  - In front of 140, only 150 and 170 are at least as tall. In front of 130, all three are taller.
  - Nobody remembers a taller person in front, so the line goes from small to tall.
hints:
  - Some people are easy to place. What does the tallest person know about the others?
  - Imagine that the line has only the tallest people. Now somebody smaller comes in. Does this change what the tall ones remember?
  - It does not, because they only count people who are at least as tall. So start with the tallest, and let each next person step in at exactly the place that they remember.
quiz:
  options: [heaps, graphs, bits]
  tell: >-
    Each person gives a rule about others, but some people do not matter for some rules. In the right order, each one can be placed for good.
thinking:
  limits: >-
    There are up to 5,000 people. All orders are hopeless, but a step that moves a part of the line for each person is fine.
  slow: >-
    Try all orders of the line, and check what everybody remembers.
  pattern: >-
    People only count those who are at least as tall. So smaller people can come in later at any place, and nothing that is already right breaks.
  build: >-
    Sort the people from tall to small. Among people of the same height, take the one with the smaller number first. Then go through this order. Each person with the number c steps into the line so that exactly c people are in front.
  corners: >-
    People of the same height count each other. If one with a larger number came first, there would not be enough people in front yet. The first person in the line always has the number 0.
complexity:
  time: O(n²)
  space: O(n)
  why: Each person may move the rest of the line by one place. For 5,000 people, these are at most 12.5 million small moves.
method:
  name: The ones who do not care come last
  spot:
    - Each item has a rule about larger or equal items only
    - An order must be found, not a number
    - A new item can be put in between
  steps:
    - Find out who does not matter for whose rule.
    - Sort so that these come later.
    - Break ties so that each rule can already hold.
    - Put each item exactly where its rule says.
  why: >-
    When a person steps in, all people in the line are at least as tall. So the place with c people in front is exactly right. Everybody who comes later is smaller, or has the same height and a larger number. Smaller people do not count. Somebody of the same height with a larger number needs more people in front, and so steps in behind. So a number that is right stays right.
ways:
  - name: Try all orders
    time: O(n! × n)
    note: Good for checking with up to 7 people.
  - name: From tall to small, step in
    time: O(n²)
    note: A sort and one line of code.
  - name: From small to tall, into empty places
    time: O(n²)
    note: The smallest person leaves exactly c empty places in front, because all others are at least as tall.
  - name: Empty places in a tree
    time: O(n log n)
    note: Find the place number c + 1 that is still empty with a Fenwick tree. Needed for hundreds of thousands of people.
tips:
  - If a rule only looks at larger items, start with the largest. This idea helps in many tasks.
  - Test ties first. Three people of the same height with 0, 1 and 2 show most mistakes.
  - You can check your answer easily. Count for each person how many people in front are at least as tall.
twists:
  - change: Everybody remembers only those who were really taller.
    then: Then people of the same height do not count each other. Let the ones with the larger number step in first. All the rest stays.
  - change: Everybody remembers the people behind them.
    then: Build the line from the back in the same way.
  - change: The numbers may be wrong. Is there any line at all?
    then: When a person steps in, there must be at least c people in the line. If not, there is none.
practice:
  name: Queue Reconstruction by Height
  url: https://leetcode.com/problems/queue-reconstruction-by-height/
bug:
  hints:
    - In the samples, all people have different heights.
    - Two people are 150 tall. One remembers 0, the other one remembers 1. Who has to step in first?
  broken: 'people.sort((one, other) => other[0] - one[0])'
  fixed: 'people.sort((one, other) => other[0] - one[0] || one[1] - other[1])'
  why: The broken line leaves people of the same height in any order. If the one with the larger number steps in first, the other one pushes them to a wrong place later.
---
`n` people stood in a line for a photo. Then it began to rain, and all of them ran away.

Now the sun is back, and everybody should stand exactly as before. Each person knows their own height. They also remember how many people in front of them were at least as tall as they are.

In which order did they stand?

## Input

The first line has `n`. Each of the next `n` lines has the height of one person and the number that this person remembers.

## Output

Print the heights in the order of the line, from the front to the back.

## Limits

- `1 ≤ n ≤ 5,000`
- each height is from `1` to `1,000,000`
- all numbers belong to a real line
