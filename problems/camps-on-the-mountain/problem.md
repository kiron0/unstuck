---
title: Camps on the mountain
level: hard
topic: dynamic-programming
added: 2026-12-29T12:17:00+06:00
summary: A long climb in one day is hard, but each night costs money too. Which camps make the way to the top cheapest?
time: 2
memory: 256
samples: 2
notes:
  - The days go from height 1 to 3, from 3 to 6 and from 6 to 7. They cost 4 + 5, 9 + 5 and 1 + 5.
  - The nights are so expensive that one long day is best.
hints:
  - Let cost[i] be the lowest price to reach camp i. The last day starts at some lower camp j. How do you get cost[i] from all these camps?
  - Multiply out the square. One part depends only on i, one part only on j, and one part is a product of both heights. What does the part with j look like, if you see the height of camp i as x?
  - Each camp j is a straight line, and you look for the lowest line at the place x. The lines get steeper and steeper, and x only grows. So keep the useful lines in a row, and walk forward through them.
quiz:
  options: [strings, union-find, matching]
  tell: >-
    The best price of a camp is made from the best prices of lower camps. The rest is only a trick to find the best of them quickly.
thinking:
  limits: >-
    With 200,000 camps, there are 20 billion pairs. So you cannot look at all lower camps for each camp.
  slow: >-
    For each camp, try all lower camps as the start of the last day. This is right, but O(n²).
  pattern: >-
    When a square of a difference is multiplied out, the product in the middle makes a straight line for each earlier camp. Then "the best earlier camp" becomes "the lowest line at x". Many lines are never the lowest one and can be thrown away. This is often called the convex hull trick.
  build: >-
    Camp j gives the line with the value cost[j] + h[j]² - 2 × h[j] × x. Keep a list of lines. For each one, store the first height from which it is lower than the line before it. For camp i, move forward while the next line is already useful at height h[i], and read the value there. Add h[i]² and c. Then add the new line for camp i at the end. Before that, remove last lines whose own part would begin only where the new line already wins.
  corners: >-
    Several lines can become useful between two camps, so move forward in a loop and not only once. Products of heights go up to 1,000,000,000,000, so use 64 bits. The place where two lines meet is not always a whole number. All heights are whole, so round it up.
complexity:
  time: O(n)
  space: O(n)
  why: Each line is added once, removed at most once, and passed at most once.
method:
  name: Lines in place of earlier results
  spot:
    - Each result is the best one over all earlier results
    - The cost has a product of something from i and something from j
    - The simple solution with two loops is too slow
  steps:
    - Multiply out the cost, and separate the parts of i and j.
    - Read the part with j as a straight line, with the value of i as x.
    - Keep only lines that are the best one somewhere, in order of their slope.
    - Find the best line for x with a pointer, or with a search.
  why: >-
    Two lines meet at only one place. The later line falls faster, so it is worse before this place and better behind it. If the new line beats the last one before the last one has beaten its own neighbour, the last one is never the best and can go. So the remaining lines are the best ones one after another, from left to right. The heights only grow, so a line that has been passed is never needed again.
ways:
  - name: Try all earlier camps
    time: O(n²)
    note: Fine up to about 10,000 camps, and good for checking.
  - name: Lines in a row with a pointer
    time: O(n)
    note: Works because both the slopes and the heights are in order.
  - name: Li Chao tree
    time: O(n log h)
    note: A tree over all heights that keeps one line in each node. Needs no order at all.
tips:
  - Write the formula on paper, and mark all parts with j. If a product of i and j is left, think of lines.
  - Store the place where a line begins to be useful, in place of comparing products of large numbers. That avoids an overflow.
  - Compare your program with the simple one on small random inputs. Mistakes with lines are hard to see by eye.
twists:
  - change: You can sleep at most k times.
    then: Make k rounds. In each one, use the results of the round before to build the lines.
  - change: The path also goes down, so the heights are not in order.
    then: The pointer does not work anymore. Use a Li Chao tree.
  - change: A day costs the climbed height, and not its square.
    then: Then breaks never help, and one long day is always best.
practice:
  name: Frog 3
  url: https://atcoder.jp/contests/dp/tasks/dp_z
bug:
  hints:
    - In the samples, at most one new line becomes the best one from one camp to the next.
    - Two camps lie far apart. How many lines can be passed on the way?
  broken: 'if (first + 1 < lines.length && from[first + 1] <= height) first++'
  fixed: 'while (first + 1 < lines.length && from[first + 1] <= height) first++'
  why: The broken line moves forward by at most one line for each camp. If the next camp is much higher, it stops at a line that is not the best one anymore.
---
There are `n` camps on the way up a mountain. You know their heights, from the lowest to the highest one. You start at the first camp and want to reach the last one.

Each day, you climb from your camp to any higher camp. A day with a climb of `d` metres costs `d × d` for food and ropes, and a fixed price `c` for the guide.

What does the whole way cost at least?

## Input

The first line has `n` and `c`. The second line has the heights of the `n` camps. Each height is larger than the one before.

## Output

Print the lowest total price.

## Limits

- `2 ≤ n ≤ 200,000`
- `1 ≤ c ≤ 1,000,000,000,000`
- each height is a number from `1` to `1,000,000`
