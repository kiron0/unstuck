---
title: Mules in order of load
level: medium
topic: linked-lists
added: 2026-12-31T19:21:00+06:00
summary: Each mule is tied to the next one. Put the whole line in order from light to heavy, only by changing ropes.
time: 3
memory: 256
samples: 2
notes:
  - The line starts as 3, 1, 4, 2 with the loads 40, 10, 30 and 20. In order from light to heavy, this is 1, 2, 4, 3.
  - The line is 2, 3, 1 with the loads 5, 6 and 7, so it is in order already.
hints:
  - Suppose you have two lines that are both in order. How do you make one line from them, and how many mules do you have to look at each time?
  - A single mule is a line in order. How can you get from many short lines to one long line without joining a tiny line to a huge one again and again?
  - Always join lines of about the same length. Keep a shelf in which place i is empty or holds a sorted line of 2^i mules. Each new mule is a line of length 1. While its place is taken, join both lines and go on to the next place.
quiz:
  options: [heaps, binary-search, stacks]
  tell: >-
    You only see the first mule of a line, and you can change ropes. Joining two sorted lines needs nothing more than that, so the whole sort is built from this one step.
thinking:
  limits: >-
    There are up to 200,000 mules. Putting each one into its place by walking along the line takes up to 20,000,000,000 steps. With joins of equal lines, each mule is looked at about 18 times.
  slow: >-
    Take one mule after another, and walk along the sorted line until you find its place. This is fine for a few thousand mules.
  pattern: >-
    In a chain, you cannot jump to the middle, but you can take the first item away and hang items behind each other very cheaply. Joining two sorted lines uses only these steps. If both lines always have the same length, each item takes part in few joins.
  build: >-
    Write a join that takes the first mules of two sorted lines. It always hangs the lighter one behind the new line, and at the end the rest of the other line. Then walk along the old line. Cut off one mule at a time, and carry it through the shelf of lines like a carry in a sum of binary numbers. At the end, join all lines on the shelf, from the short ones to the long ones.
  corners: >-
    Mules with the same load keep their order, so in a tie, take the one from the line that came first. Read the note about the next mule before you change it. The last mule must point to nobody.
complexity:
  time: O(n × log n)
  space: O(log n)
  why: A mule moves to a place that is one higher with each join, and there are about log n places. Besides the notes, only the shelf is needed.
method:
  name: Sort a chain with joins of equal lines
  spot:
    - The items are linked and not numbered
    - Links can be changed, but jumps are not possible
    - Equal items should keep their order
  steps:
    - Write one join for two sorted chains.
    - Start with chains of length 1.
    - Join only chains of the same length.
    - Join what is left at the end.
  why: >-
    In a join, the lightest mule of all that are left is one of the two first ones, because both lines are sorted. So taking the lighter one is always right. The shelf holds lines of 1, 2, 4, 8 and so on mules. A line on a higher place is made of mules that came earlier in the old line. So in each join, the line from the shelf comes first, and in a tie its mule goes first. That keeps the order of equal loads. Each join puts a mule into a line twice as long, and no line is longer than n. So each mule takes part in at most log n joins on the shelf, and the joins at the end add only a little.
ways:
  - name: Find the place by walking
    time: O(n²)
    note: Hang each mule into a sorted line. Short, and good for testing.
  - name: Copy into an array
    time: O(n × log n)
    note: Write down all mules, sort them, and tie them again. In practice, this is often the simplest way, but it needs memory for the copy.
  - name: Halve with recursion
    time: O(n × log n)
    note: Find the middle with two walkers, sort both halves, and join them.
  - name: Joins with a shelf
    time: O(n × log n)
    note: One walk, no middle and no recursion.
tips:
  - Start a new chain with an empty place in front of it. Then the first item is not a special case.
  - In a join, compare with "at most" and not with "less than", and take the earlier line in a tie. This makes the sort stable.
  - Merge sort is the natural sort for chains. Other fast sorts need jumps to any place.
twists:
  - change: The mules come from ten lines that are all sorted already.
    then: Keep the first mule of each line in a heap, or join the lines in pairs.
  - change: The line should be sorted by load, and mules with the same load by number.
    then: Compare the numbers when the loads are equal. Then the order at the start does not matter.
  - change: The line is nearly sorted, with only a few mules in the wrong place.
    then: Cut it into parts that are in order already, and join these. If there are few parts, this is much faster.
practice:
  name: Sort List
  url: https://leetcode.com/problems/sort-list/
bug:
  hints:
    - In the samples, all loads are different.
    - Two mules carry the same load. Which one is in front at the end, and which one was in front before?
  broken: 'if (loads[early] < loads[late]) {'
  fixed: 'if (loads[early] <= loads[late]) {'
  why: If both loads are equal, the broken line takes the mule from the later line first. So mules with the same load change their order.
---
A line of `n` mules walks up a narrow mountain path. Each mule is tied to the one behind it with a rope. On a small card, each mule has its load and the number of the mule behind it.

The guide wants the mules to walk in order of their loads, from the lightest to the heaviest. If two mules carry the same load, the one that is in front now should stay in front of the other one.

Print the new order. You could copy everything into a list and sort it. But try to do it as on the mountain, only by opening ropes and tying them again.

## Input

The first line has `n` and `f`, the number of the first mule. Each of the next `n` lines has two numbers for the mules from `1` to `n`, the load of this mule and the number of the mule behind it. For the last mule of the line, the second number is `0`.

## Output

Print the numbers of the mules in the new order, from front to back, on one line.

## Limits

- `1 ≤ n ≤ 200,000`
- each load is from `1` to `1,000,000,000`
- all mules are in the same line
