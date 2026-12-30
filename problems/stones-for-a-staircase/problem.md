---
title: Stones for a staircase
level: hard
topic: heaps
added: 2026-12-30T17:30:00+06:00
summary: Make a row of stone piles into a rising staircase. Each stone that you add or take away costs one coin.
time: 2
memory: 256
samples: 2
notes:
  - Change the piles to 2, 3, 6 and 7. One stone leaves the first pile, one comes to the second, and one leaves the third.
  - Every pile is already higher than the one before, so nothing has to change.
hints:
  - Rising by at least 1 is a little hard to work with. Subtract 1 from the second pile, 2 from the third and so on. What must be true for the new numbers?
  - Now the numbers must only never fall. If a new number is lower than an earlier one, both have to meet somewhere. The cost for the two is their difference, wherever they meet.
  - Keep all numbers that could still be lowered in a heap with the largest on top. For each new number, put it in twice and take out the largest. The difference between the two is the new cost.
quiz:
  options: [stacks, segment-trees, binary-search]
  tell: >-
    Earlier choices may turn out too high, and you always need the highest one to correct it. A structure that gives the largest item again and again fits.
thinking:
  limits: >-
    There are up to 200,000 piles with up to a billion stones. A table with a cost for each pile and each height is far too large. Even only the heights that appear would give 40,000,000,000 entries.
  slow: >-
    For each pile and each possible height, keep the lowest cost for all piles so far. The best heights are always among the given numbers, after subtracting the places. This works for about 2,000 piles.
  pattern: >-
    Look at the cost as a function of the height of the last pile. It falls, then it is flat, and it has only bends. Each new pile adds the same simple shape to it. So it is enough to keep the places of the bends, and only the largest one matters at each step.
  build: >-
    Go through the piles from left to right. The goal of a pile is its height minus its place in the row. Put the goal into the heap twice. Then take out the largest number and add its difference to the goal to the cost. If the goal itself is the largest, the difference is 0, and one copy stays. If an earlier number is larger, it leaves, and both copies of the goal stay.
  corners: >-
    Two equal piles next to each other are not allowed, so subtract the places first. A height may become negative, which means digging. The cost can reach 200,000,000,000,000, so it needs 64 bits in C++.
complexity:
  time: O(n log n)
  space: O(n)
  why: For each pile, there are two additions to the heap and one removal, and each takes O(log n).
method:
  name: Bends in a heap (slope trick)
  spot:
    - Each change costs its size
    - The result must never fall, or must always rise
    - A table over all heights would be the slow way
  steps:
    - Turn rising by 1 into never falling by subtracting the places.
    - Put each number into a heap twice.
    - Take out the largest one.
    - Add its difference to the number to the cost.
  why: >-
    Let f(x) be the lowest cost for the piles so far if the last one is at most x. This function never grows with x, and its slope changes by 1 at each number in the heap. Right of the largest number it is flat, and there it has its lowest value. A new pile with the goal g adds the distance between x and g. This makes the slope 1 smaller on the left of g and 1 larger on the right, so g becomes a bend twice. Now the part on the far right rises. But a height of at most x may also be lower, so the rising part becomes flat again. This removes the largest bend. The lowest value grows by the distance between the largest bend and g, which is exactly what the steps add.
ways:
  - name: Try all changes
    time: exponential
    note: Only for a handful of small piles.
  - name: Table over piles and heights
    time: O(n²)
    note: Use only the heights that appear. It is easy to understand and good for testing.
  - name: Heap with bends
    time: O(n log n)
    note: Very short code. The table is the best way to believe it.
tips:
  - Write the table first and print the function for each pile. You can see how the bends move, and the short code stops being magic.
  - Subtracting the place is a useful trick whenever something has to rise by at least 1.
  - The largest number after each step tells you more than the cost. Go back from the last pile and never let a height be larger than the next one, and you get the finished heights.
twists:
  - change: Equal heights next to each other are allowed.
    then: Leave out the step with the places.
  - change: Adding a stone costs more than taking one away.
    then: Put the goal into the heap once for each coin of both prices, and take out as many as one side costs.
  - change: You can only add stones.
    then: No heap is needed. Raise each pile to one more than the pile before, if it is lower.
practice:
  name: Sonya and Problem Wihtout a Legend
  url: https://codeforces.com/problemset/problem/713/C
bug:
  hints:
    - In the samples, an earlier pile never has to be lowered twice.
    - Try the piles 9, 6 and 3. After the first two are fixed, how high is the second one?
  broken: cost += bends[0] - goal
  fixed: cost += pop() - goal
  why: The broken line reads the largest number but leaves it in the heap. So a pile that has already been lowered is still counted with its old height, and the next low pile pays for it again.
---
In a garden, there are `n` piles of flat stones in a row. You want to turn them into a staircase. From left to right, each pile must be at least one stone higher than the pile before.

You can add a stone to a pile or take one away. Each of these costs one coin. If a pile has no stones left, you can still make it lower by digging, also for one coin per step. So the final height may also be 0 or negative.

What is the smallest number of coins that you need?

## Input

The first line has `n`. The second line has the heights of the `n` piles from left to right.

## Output

Print one number, the smallest number of coins.

## Limits

- `1 ≤ n ≤ 200,000`
- each height is from `0` to `1,000,000,000`
