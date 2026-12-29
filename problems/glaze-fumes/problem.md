---
title: Glaze fumes
level: medium
topic: greedy
added: 2026-12-29T10:17:00+06:00
summary: A kiln fires one pot an hour, and each glaze needs a pause before it comes again. How many hours do all pots need?
time: 2
memory: 256
samples: 2
notes:
  - Fire the pots as 1, 2, empty, 1, empty, empty, 1. The three pots with glaze 1 need seven hours, and the other pot fits in between.
  - There are enough other pots to fill the pause. The order 1, 2, 1, 3, 4 has no empty hour.
hints:
  - Which glaze causes the most trouble? Look only at this one, and forget all other pots for a moment.
  - The glaze with the most pots needs a pause after each of its pots, except the last one. Draw these pots with their pauses as rows of the same length, and put the other pots into the gaps.
  - With m pots of the most common glaze, there are m - 1 full rows with k + 1 hours each. The last row has one pot for each glaze that also has m pots. But the answer is never smaller than n.
quiz:
  options: [two-pointers, graphs, tries]
  tell: >-
    Only the numbers of equal items matter, and the most common item alone decides how long everything takes.
thinking:
  limits: >-
    With 200,000 pots and a pause of 200,000 hours, the answer can be about 40 billion. So you cannot even go through the hours one by one.
  slow: >-
    Go hour by hour, and always fire a pot of the allowed glaze with the most pots left. This is right, but it visits each empty hour as well.
  pattern: >-
    When equal items must stay apart, the most common item sets the frame. Its pots stand in one column, and everything else only fills the space between them. So you can count the hours without building a plan.
  build: >-
    Count the pots of each glaze. Let m be the largest count, and let t be the number of glazes that have this count. The frame has m - 1 rows with k + 1 hours and a last row with t hours. Take this number or n, whichever is larger.
  corners: >-
    Several glazes can share the largest count, and then all of them have a pot in the last row. If there are many different glazes, the frame is too small for all pots, but then no hour stays empty and the answer is n. With k = 0, the answer is always n.
complexity:
  time: O(n)
  space: O(n)
  why: Each pot is counted once, and each glaze is looked at once.
method:
  name: The most common item sets the frame
  spot:
    - Equal items need some distance between them
    - You can choose the order of all items
    - You need the length of the plan or a yes or no, and not only the plan
  steps:
    - Count each kind of item.
    - Take the largest count, and see how many kinds share it.
    - Lay out this kind with its gaps as rows of equal length.
    - Compare the size of this frame with the number of items, and take the larger one.
  why: >-
    Two pots of the most common glaze are at least k + 1 hours apart, so its first and last pot need (m - 1) × (k + 1) + 1 hours. For t glazes with m pots, the last pots all come that late, and each one needs its own hour. So fewer hours are impossible. To reach this number, take the other glazes one after another, and put each pot one row above the pot before it. At the top, go on at the bottom. Two equal pots then never share a row, and the later one never stands further left. If the gaps are full, the rows only become longer.
ways:
  - name: Hour by hour, the most common allowed glaze first
    time: O(hours × glazes)
    note: Easy to believe and good for checking, but slow for long pauses.
  - name: A heap of counts and a queue of glazes that wait
    time: O(n log n)
    note: Also gives the plan itself. Jump over empty hours.
  - name: Count the frame
    time: O(n)
    note: The shortest way when only the length is needed.
tips:
  - Draw one small case with rows before you write a formula. Then you see where the last row ends.
  - Test a case in which two glazes share the largest count, and one in which no hour is empty.
  - The answer does not fit into 32 bits. In C++, use long long before you multiply.
twists:
  - change: Print the plan as well.
    then: Fill the frame as in the reason above, from the bottom to the top, or use a heap with a waiting queue.
  - change: The pots must be fired in the given order.
    then: Then there is nothing to choose. Store the last hour of each glaze, and wait when it is too early.
  - change: Empty hours are not allowed. Is there any plan?
    then: Check if the frame has at most n hours. For k = 1, this means that no glaze has more than half of the pots, rounded up.
practice:
  name: Task Scheduler
  url: https://leetcode.com/problems/task-scheduler/
bug:
  hints:
    - In both samples, only one glaze has the largest count.
    - Two glazes have the largest count. Who has a pot in the last row?
  broken: 'const hours = (most - 1) * (k + 1) + 1'
  fixed: 'const hours = (most - 1) * (k + 1) + shared'
  why: The broken line gives the last row only one pot. But each glaze with the largest count needs an hour there.
---
A pottery has `n` pots to fire, and its kiln fires one pot in each hour. Each pot has a glaze, and each glaze leaves its own fumes in the kiln.

After a pot with some glaze, at least `k` hours must pass before the next pot with the same glaze. In these hours, the kiln can fire pots with other glazes, or it can stay empty. You choose the order of the pots.

How many hours pass from the start of the first pot to the end of the last one, if you plan well?

## Input

The first line has `n` and `k`. The second line has `n` numbers, the glaze of each pot.

## Output

Print the smallest number of hours.

## Limits

- `1 ≤ n ≤ 200,000`
- `0 ≤ k ≤ 200,000`
- each glaze is a number from `1` to `1,000,000,000`
