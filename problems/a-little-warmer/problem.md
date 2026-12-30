---
title: A little warmer
level: medium
topic: segment-trees
added: 2026-12-30T01:20:00+06:00
summary: Hot springs lie along a valley. Each bath must be a little warmer than the last one. How many can you take?
time: 2
memory: 256
samples: 2
notes:
  - Take the baths with 30, 32, 35 and 38 degrees. From 35, the bath with 41 is too hot for you.
  - Each next spring is too much warmer or colder, so one bath is all you can do.
hints:
  - Suppose that you are in a spring right now, and it is your last bath. What do you need to know about the springs before it?
  - For each spring, find the longest series of baths that ends there. Only the last temperature of a series matters for what comes next.
  - So keep the best length for each temperature. For a spring with t degrees, you need the largest length among the temperatures from t - k to t - 1. After that, one single value changes. Which structure can do both quickly?
quiz:
  options: [network-flow, bits, linked-lists]
  tell: >-
    Again and again, you need the largest value of a range, and between these questions, single values change.
thinking:
  limits: >-
    There are up to 200,000 springs. To look back at all springs before each one takes 20 billion steps.
  slow: >-
    For each spring, go through all springs before it, and take the longest series that can go on here.
  pattern: >-
    You choose some items in order, and only the last one decides what may follow. If you store the best result under this last value, each step is a question about a range of values.
  build: >-
    Make a tree over all temperatures, with 0 everywhere. Go through the springs in order. For a spring with t degrees, ask for the largest value from t - k to t - 1, and add 1. Store this number at t, and repair the tree above it. The largest number that you ever store is the answer.
  corners: >-
    The lower end of the range can be below 0, so cut it off. The bath must be really warmer, so t itself is not in the range. The first bath can have any temperature, and this works by itself, because an empty range gives 0.
complexity:
  time: O(n log a)
  space: O(a)
  why: Here a is the highest temperature. Each spring needs one question and one change, and both take one step for each level of the tree.
method:
  name: Best result for each last value
  spot:
    - You choose items in order, as many as possible
    - The next item must be in a range that depends on the last one
    - The values are not too large
  steps:
    - Store the best length for each possible last value.
    - Ask for the largest one in the allowed range.
    - Add one, and store it under the new value.
    - Use a tree for largest values with changes.
  why: >-
    Take the longest series that ends in a spring with t degrees, and remove this bath. The rest is a series that ends with a temperature from t - k to t - 1, at an earlier spring. It cannot be longer than the best one that is stored there. The other way round, every stored series with such an end can go on with t. So the largest stored value plus one is exactly right. A later spring with the same temperature never has a shorter result than an earlier one, because the stored values only grow. So you can simply write over the old one.
ways:
  - name: Look back at all springs
    time: O(n²)
    note: Good for checking and for up to about 10,000 springs.
  - name: Sorted list of ends
    time: O(n log n)
    note: This is the famous short way for rising series without a limit. With the limit k, it does not work.
  - name: A tree over the temperatures
    time: O(n log a)
    note: One question and one change for each spring.
tips:
  - Without the limit k, the range always begins at 0. Then a Fenwick tree for largest values is enough.
  - If the temperatures were huge, replace each one by its place in the sorted list, and find the lower end by binary search.
  - Say clearly if your ranges include their last value or not. Half of all mistakes in such trees come from there.
twists:
  - change: The springs also have a price, and you want to spend as little as possible for a series of any length.
    then: Then store the best sum in place of the length.
  - change: In how many ways can you take the largest number of baths?
    then: Store the best length together with the number of ways, and add up the ways of equal lengths.
  - change: The next bath may be up to k degrees warmer or colder.
    then: Ask for the range from t - k to t + k. All the rest stays.
practice:
  name: Longest Increasing Subsequence II
  url: https://leetcode.com/problems/longest-increasing-subsequence-ii/
bug:
  hints:
    - In the samples, all springs have different temperatures.
    - Two springs have exactly 35 degrees. Can you bathe in both?
  broken: 'const baths = largest(Math.max(0, degrees - k), degrees + 1) + 1'
  fixed: 'const baths = largest(Math.max(0, degrees - k), degrees) + 1'
  why: The broken line also looks at springs with exactly the same temperature. But the next bath must be warmer than the last one.
---
`n` hot springs lie along a river. You walk down the valley once, from the first spring to the last one, and you never go back.

You know the temperature of each spring. You can start with any of them. After that, each bath must be warmer than the one before, but your body can only take `k` degrees more at a time. You may walk past as many springs as you like.

What is the largest number of baths?

## Input

The first line has `n` and `k`. The second line has the temperatures of the springs, in the order of your walk.

## Output

Print the largest number of baths.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ k ≤ 200,000`
- each temperature is from `1` to `200,000`, because the thermometer shows very small steps
