---
title: Two stones for the scale
level: easy
topic: hashing
added: 2026-12-30T19:30:00+06:00
summary: Stones come out of a box one by one. Stop as soon as two of them weigh exactly as much as the sack on the scale.
time: 1
memory: 256
samples: 2
notes:
  - After the fourth stone, 7 + 3 = 10 fits. Before this, no two stones weigh 10 together. The stones 6 and 4 would fit too, but the 4 comes later.
  - One stone with the weight 4 is not enough, because it cannot be used twice. No two stones make 8.
hints:
  - When a new stone comes out, you know exactly how heavy its partner must be. How?
  - Going through all earlier stones to look for this partner is slow. Which structure answers the question "was there a stone with this weight?" at once?
  - Keep a map from each weight to the first stone with it. For each new stone, look for its partner first, and only then put the new stone into the map.
quiz:
  options: [heaps, dynamic-programming, stacks]
  tell: >-
    For each item, exactly one partner value fits, and you need to know whether it was there before. Looking up a value is what a map is made for.
thinking:
  limits: >-
    There are up to 200,000 stones. Comparing each stone with all earlier ones can take 20,000,000,000 steps. A fixed number of steps for each stone is fine.
  slow: >-
    For each new stone, go through all earlier stones and add the weights. For a few thousand stones, this is quick enough.
  pattern: >-
    The sum is known, and one part is known. So the other part is known as well. A search for a pair becomes a search for one value.
  build: >-
    Go through the stones in order. For the stone with the weight w, look up t - w in the map. If it is there, print both numbers and stop. If it is not, store the number of this stone under its weight, but only if this weight is new.
  corners: >-
    A stone that weighs exactly half of the sack must not be its own partner, so look before you store. Two such stones together are fine. If a weight appears several times, the first of these stones is wanted.
complexity:
  time: O(n)
  space: O(n)
  why: Each stone needs one look into the map and at most one new entry, and both take the same short time on average.
method:
  name: Look up the missing partner
  spot:
    - Two items must reach an exact sum
    - The items come in a fixed order
    - The original places are needed
  steps:
    - Work out which partner the new item needs.
    - Look for it among the earlier items.
    - Store the new item afterwards.
  why: >-
    When the stone number j comes out, the map holds exactly the weights of the stones 1 to j - 1. So the look finds a partner if and only if one of the earlier stones fits to stone j. The first time that this happens gives the smallest possible j. For this j, all partners have the same weight, and the map keeps the first stone with this weight. So the other number is the smallest possible one too.
ways:
  - name: Compare all pairs
    time: O(n²)
    note: No extra memory, and good for testing.
  - name: Sort and move two ends inwards
    time: O(n log n)
    note: It finds some fitting pair, but not directly the one that is complete first.
  - name: Map of earlier weights
    time: O(n)
    note: One walk, and it stops as early as possible.
tips:
  - "Whenever you search for two things, ask: if I fix one of them, is the other one determined?"
  - The order of looking and storing decides whether an item can meet itself. Say aloud what the map holds at the moment of the look.
  - In JavaScript, use a Map and not a plain object for numbers as keys. It is faster and keeps the type.
twists:
  - change: Count all fitting pairs.
    then: Store how often each weight has appeared, and add this count for each new stone.
  - change: Three stones must reach the sum.
    then: Fix one stone and look for a pair among the others, best with a sorted list and two ends.
  - change: The two stones may not be further apart than d places.
    then: Store the last stone for each weight instead of the first one, and check the distance.
practice:
  name: Two Sum
  url: https://leetcode.com/problems/two-sum/
bug:
  hints:
    - In the samples, no weight that is needed appears twice.
    - The sack weighs 9, and the stones are 4, 4 and 5. Which two numbers should be printed?
  broken: 'first.set(stone, i + 1)'
  fixed: 'if (!first.has(stone)) first.set(stone, i + 1)'
  why: The broken line replaces the entry each time, so the map keeps the last stone with a weight. The task asks for the smallest number, so the first one must stay.
---
On one side of an old scale, there is a sack that weighs `t` grams. On the other side, there is room for exactly two stones.

You take the stones out of a box, one after another. Each time, you check whether two of the stones that are out already weigh exactly `t` grams together. As soon as this is possible, you stop.

Which two stones do you put on the scale? If the last stone fits to several earlier ones, take the one that came out first.

## Input

The first line has `n`, the number of stones in the box, and `t`. The second line has the weights of the stones in the order in which they come out.

## Output

Print the numbers of the two stones, the smaller number first. The stones are numbered from 1. If no two stones fit, print `0 0`.

## Limits

- `2 ≤ n ≤ 200,000`
- `1 ≤ t ≤ 2,000,000,000`
- each stone weighs from `1` to `1,000,000,000` grams
