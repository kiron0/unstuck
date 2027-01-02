---
title: The second warmer day
level: hard
topic: stacks
added: 2027-01-02T13:20:00+06:00
summary: For each day, find the second later day that is warmer. How many days do you have to wait for it?
time: 1
memory: 256
samples: 2
notes:
  - After day 1 with 20, the warmer days are day 2, day 3 and day 4. The second one is day 3, so the answer is 2. After day 2 with 40, only day 4 is warmer. After day 3, day 4 is the only later day.
  - The second day is as warm as the first one, and this is not warmer.
hints:
  - First think about the next warmer day. You can keep a pile of days that still wait for a warmer one. What is special about the order of the values in this pile?
  - When a warmer day comes, some days leave this pile. But they are not finished, because they now wait for one more warmer day. Where can you put them?
  - Use a second pile for them. The new day first helps the second pile and then the first one. In which order must the days move from one pile to the other?
quiz:
  options: [heaps, queues, binary-search]
  tell: >-
    Each day waits for a larger value, and the newest waiting days with small values are served first. This is the order of a pile.
thinking:
  limits: >-
    There are up to 200,000 days, so looking at all later days for each day takes up to 20,000,000,000 steps. Each day may be touched only a few times.
  slow: >-
    For each day, walk through the later days, and count the warmer ones until you find two.
  pattern: >-
    Days wait in two groups. Some have not seen any warmer day yet, and the others have seen exactly one.
  build: >-
    Keep two piles. In each pile, the values never get larger from bottom to top. For a new day, first look at the second pile. Take away all days that are colder than the new day, because this is their second warmer day, and write down the answer. Then look at the first pile. All colder days there have now found their first warmer day. Move them together to the second pile, so that they keep their order. At last, put the new day on the first pile.
  corners: >-
    Equal values are not warmer. Help the second pile first, because otherwise one day would count twice. The days must keep their order when they move. Days that are still in a pile at the end get 0.
complexity:
  time: O(n)
  space: O(n)
  why: Each day enters each pile at most once and leaves it at most once.
method:
  name: Two piles of waiting items
  spot:
    - The second larger item after each item
    - Items wait for a larger value
    - All questions have the same form
  steps:
    - Finish small values in the second pile.
    - Take small values from the first pile.
    - Move them over in the same order.
    - Put the new item on the first pile.
  why: >-
    The first pile holds all days without a later warmer day so far. If a day in this pile had a smaller value than a day above it, the upper day would be a later warmer day, and this is impossible. So the values never rise from bottom to top, and the days that are colder than the new day are all at the top. The second pile holds the days with exactly one warmer day so far. Before the new day moves others there, it removes all days that are colder than itself. So every day that stays has at least the value of the new day, and every day that moves over has a smaller value. Put them on top in their old order, and the second pile is in order again. In this way, each day gets its first and its second warmer day at the right time, and never the same day for both.
ways:
  - name: Look at all later days
    time: O(n²)
    note: Good for testing.
  - name: From warm to cold
    time: O(n × log(n))
    note: Go through the days from the warmest to the coldest one, and keep the places of all warmer days in a sorted set. The second place after the day is the answer.
  - name: A pile and a heap
    time: O(n × log(n))
    note: Put the days that wait for their second warmer day into a heap with the coldest day on top. Then you do not have to think about the order.
  - name: Two piles
    time: O(n)
    note: No sorting at all.
tips:
  - If items wait for the next larger one, keep them in a pile and serve them from the top.
  - If an item needs two events, give it a second pile after the first event.
  - When you move a group from pile to pile one by one, its order is turned around. Move it through a helper list.
twists:
  - change: You want the third warmer day.
    then: Use a third pile. For each new day, begin with the last pile and go back to the first one.
  - change: The second warmer day should be warmer than the first warmer day too.
    then: Then follow the links. Find the next warmer day for each day, and take the next warmer day of this one.
  - change: The days form a circle.
    then: Go around two times, and write down only the first answer for each day.
practice:
  name: Next Greater Element IV
  url: https://leetcode.com/problems/next-greater-element-iv/
bug:
  hints:
    - In the samples, never do two days find their first warmer day at the same time.
    - Try the days 30, 10, 50, 20. Which days move when day 3 comes? And what should day 4 find?
  broken: 'for (const waiting of moved) second.push(waiting)'
  fixed: 'for (const waiting of moved.reverse()) second.push(waiting)'
  why: The coldest day must be on top of the second pile. The broken line turns the order around, so a warmer day hides the colder ones below it.
---
A weather station writes down one temperature for each day. It uses its own scale, where a larger number means a warmer day.

For each day, look at the later days that are warmer. The first of them is the first warmer day, and the next one after it is the second warmer day. The second one does not have to be warmer than the first one. It only has to be warmer than the day that you started with.

For each day, how many days do you have to wait for its second warmer day?

## Input

The first line has `n`. The second line has the `n` temperatures.

## Output

Print `n` numbers in one line, the waiting time for each day. If there is no second warmer day, print 0.

## Limits

- `1 ≤ n ≤ 200,000`
- the temperatures are from `0` to `1,000,000,000`
