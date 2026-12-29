---
title: A good run of days
level: hard
topic: queues
added: 2026-12-29T21:17:00+06:00
summary: A market stall wins money on some days and loses it on others. What is the shortest run of days that earns enough?
time: 2
memory: 256
samples: 2
notes:
  - The days 3 and 4 bring 4 + 3 = 7. No single day brings 6 or more.
  - All days together bring 4, and no part of them brings more than 5.
hints:
  - Save the sum of the first i days for each i. How do you get the sum of any run of days from two of these numbers?
  - For a run that ends today, you need an earlier sum that is at least k smaller than the sum of today. Suppose there are two earlier sums, and the later one is not larger. Is the other one still useful?
  - Keep only useful starts in a queue. The sums in it always rise. Take starts away from the front as long as they reach k with today, because no later end can be better for them. Take starts away from the back if their sum is not smaller than the new one.
quiz:
  options: [tries, matching, union-find]
  tell: >-
    You look for the shortest stretch, but the numbers can be negative. So a longer stretch can have a smaller sum, and a simple window does not work.
thinking:
  limits: >-
    With 200,000 days, there are 20 billion runs. So you need a constant amount of work for each day on average.
  slow: >-
    For each first day, add up day by day until the sum reaches k. If it never does, you walk to the end each time.
  pattern: >-
    A sum of a stretch is the difference of two running totals. For each end, you want the latest start whose total is small enough. A start that is older and has no smaller total can never win, so throw it away.
  build: >-
    Compute the running totals, and begin with a total of 0 before the first day. Go through the ends from left to right. While the total of today minus the total at the front of the queue is at least k, save the length if it is shorter, and remove the front. While the total at the back is at least as large as the one of today, remove the back. Then put today into the queue as a new start.
  corners: >-
    The start before the first day must be in the queue, or runs that begin on day 1 are missing. More than one start can leave the front on the same day, and the last one of them gives the shortest run. There may be no such run at all. The sums can reach 200 billion, which needs 64 bits in C++.
complexity:
  time: O(n)
  space: O(n)
  why: Each day enters the queue once and leaves it at most once.
method:
  name: A queue of useful starts
  spot:
    - The shortest stretch whose sum is large enough
    - Some numbers are negative
    - A window with two ends fails, because the sum does not only grow
  steps:
    - Build the running totals.
    - Remove starts from the front as soon as they are good enough.
    - Remove starts from the back that are not smaller than the new total.
    - Put the new total at the back.
  why: >-
    There are two reasons to forget a start. If it already makes a good run with today, each later end only makes a longer run with it. And if today has a total that is not larger, today is the better start for all later ends, because the run gets shorter and its sum is not smaller. All other starts stay. Their totals rise from front to back, so the front has the smallest total. If the front is not good enough, no start is.
ways:
  - name: All runs
    time: O(n²)
    note: Good for checking.
  - name: Sort the totals
    time: O(n log n)
    note: Go through the totals from small to large, and find the latest start with a tree of largest places.
  - name: Search in the queue in halves
    time: O(n log n)
    note: Keep a rising stack of starts, and find the last one that is small enough. No removal at the front is needed.
  - name: A queue of useful starts
    time: O(n)
    note: The fastest way, and also the shortest.
tips:
  - If there are no negative numbers, a simple window with two ends is enough. Say this first in an interview.
  - Save places in the queue and not totals. You need the place for the length.
  - Use an array with an index for the front. Removing the first item of an array for real can be slow.
twists:
  - change: Find the longest run that brings at least k.
    then: Now early starts are better. Keep only the starts with a new smallest total, and go through the ends from the back.
  - change: The run must have at least m days.
    then: Put a start into the queue m days later.
  - change: Count all runs that bring at least k.
    then: Count smaller totals with a Fenwick tree over the sorted totals.
practice:
  name: Shortest Subarray with Sum at Least K
  url: https://leetcode.com/problems/shortest-subarray-with-sum-at-least-k/
bug:
  hints:
    - In the samples, at most one start leaves the front of the queue on each day.
    - Two small days are followed by a very good one. Which starts are good enough on that day, and which one is the best?
  broken: 'if (front < queue.length && totals[end] - totals[queue[front]] >= k) {'
  fixed: 'while (front < queue.length && totals[end] - totals[queue[front]] >= k) {'
  why: The broken line removes only one start each day. The starts behind it make shorter runs with the same end, and they are looked at too late or never.
---
For `n` days, you have written down how much money a market stall made. On some days it was a loss, and then the number is negative.

You want to tell a friend about a good run. It is a number of days in a row, and together they must bring at least `k` coins. The shorter the run is, the better the story.

What is the shortest run?

## Input

The first line has `n` and `k`. The second line has the number of coins for each day.

## Output

Print the smallest number of days, and the first day of this run. If there are several such runs, choose the one that begins first. If there is no run with at least `k` coins, print `-1`.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ k ≤ 1,000,000,000`
- the number for each day is from `-1,000,000` to `1,000,000`
