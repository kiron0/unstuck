---
title: Weakest rower
level: medium
topic: stacks
added: 2026-12-28T21:26:00+06:00
summary: A crew is a stretch of the line, and its weakest rower sets the pace. Find the crew with the best score.
time: 2
memory: 256
samples: 2
notes:
  - Rowers 2 to 4 have 15 together, and the weakest one has 4. That makes 60.
  - One strong rower alone scores 7 × 7 = 49. All others would slow this rower down.
hints:
  - Many crews share the same weakest rower. Which of them is the best one?
  - Every rower adds to the sum. So for a fixed weakest rower, the crew should reach as far as possible in both directions.
  - It stops at the nearest weaker rower on each side. Keep a stack of rowers with rising strength. When a weaker one arrives, the rowers on top have found their right border, and their left border is right below them.
quiz:
  options: [two-pointers, prefix-sums, binary-search]
  tell: >-
    For each item you need the nearest smaller one on both sides. A stack with rising values finds both in a single pass.
thinking:
  limits: >-
    100,000 rowers make 5 billion crews. Sums are cheap with running totals, but looking at every crew is too much.
  slow: >-
    Fix the first rower and extend the crew, with the sum and the weakest one in two variables. Most crews are pointless, because one more strong rower would have improved them.
  pattern: >-
    Turn the question around. Do not ask for the weakest rower of a crew. Ask for the best crew of a weakest rower. There are only `n` such crews, and each one ends just before someone weaker.
  build: >-
    Go through the line with a stack of rowers whose strength rises. When the next rower is weaker than the top, take the top off. Its crew ends before the next rower and starts after the one now on top. Running totals give the sum at once.
  corners: >-
    The crew of a rower also reaches to the left, over everyone who has been taken off before. At the end of the line, some rowers are still on the stack. A rower with strength `0` after the last one takes them all off.
complexity:
  time: O(n)
  space: O(n)
  why: Each rower goes onto the stack once and comes off once.
method:
  name: Let each item be the smallest
  spot:
    - The score of a stretch uses its smallest or largest value
    - You look for the best of all stretches
    - A longer stretch is better as long as that value stays
  steps:
    - 'Ask for each item: how far can a stretch reach in which this item is the smallest?'
    - Keep a stack of positions with rising values.
    - When a smaller value arrives, take off the larger ones. The new item is their right border, and the one below on the stack is their left border.
    - Compute the score with running totals. At the end, a `0` empties the stack.
  why: >-
    The best crew has some weakest rower. With this rower as the weakest, more rowers only add to the sum, so the crew reaches to the next weaker one on both sides. The stack finds exactly these borders: everyone between two neighbours on the stack was taken off, so they were at least as strong as the upper one.
ways:
  - name: Every crew
    time: O(n²)
    note: Up to about 20,000 rowers.
  - name: Split at the weakest rower
    time: O(n log n) or worse
    note: A clear idea, but sorted lines need a quick way to find the minimum.
  - name: A stack
    time: O(n)
    note: Each rower goes on and off once.
tips:
  - 'Equal values: the first one taken off gets a crew that is too short. The last one gets the full crew, so the best score is still right.'
  - The wall at the end saves a second loop. It must be smaller than every real value.
  - Draw the strengths as bars. The question then looks like a rectangle under a skyline.
twists:
  - change: The largest rectangle under a skyline
    then: The sum becomes the width. Everything else stays.
  - change: The sum of the smallest values of all stretches
    then: Multiply the steps to the left border by those to the right. With equal values, be strict on one side only.
  - change: Strengths can be negative
    then: A longer crew is no longer always better. Then you also need the best running total inside the borders.
practice:
  name: Maximum Subarray Min-Product
  url: https://leetcode.com/problems/maximum-subarray-min-product/
bug:
  hints:
    - In the samples, the best crews have their weakest rower on the left. Try `6 5`.
    - The top of the stack is taken off. Who stood between it and the rower below?
  broken: const left = top
  fixed: 'const left = stack.length ? stack[stack.length - 1] + 1 : 0'
  why: The broken line starts the crew at the weakest rower. Everyone between this rower and the next one on the stack was stronger, so they belong to the crew too.
---
The rowers of a club stand in a line, and each one has a strength. The coach picks a crew of one or more rowers who stand next to each other.

The whole crew has to row at the pace of its weakest member. So the score of a crew is the **sum** of all strengths, times the **lowest** strength in the crew. Find the highest score.

## Input

The first line has `n`. The second line has the strength of each rower, in the order of the line.

## Output

Print the highest score.

## Limits

- `1 ≤ n ≤ 100,000`
- Every strength is between `1` and `100,000`
