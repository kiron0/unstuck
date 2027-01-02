---
title: Beach huts in exactly k groups
level: hard
topic: dynamic-programming
added: 2027-01-02T08:12:00+06:00
summary: Paint the huts that have no colour yet, so that there are exactly k groups of equal colour. How cheap is it?
time: 2
memory: 256
samples: 2
notes:
  - Paint hut 1 with colour 2 for 1, and hut 3 with colour 1 for 2. Then the colours are 2, 2, 1 and 1, so there are two groups.
  - All huts are painted already with the colours 1, 2 and 1. These are three groups, and this cannot be changed.
hints:
  - Go through the huts from left to right. What do you have to know about the huts before to continue?
  - Keep the cheapest price for each colour of the last hut and each number of groups so far. How does a new hut change these two values?
  - If the new hut has another colour than the last one, a new group begins. So you need the cheapest price over all other colours. How can you get this for each colour without looking at all of them again?
quiz:
  options: [greedy, graphs, segment-trees]
  tell: >-
    The huts are handled in order, and only the last colour and the number of groups matter for the rest. So a table over both is enough.
thinking:
  limits: >-
    With up to 200 huts, 50 colours and 200 groups, the table has 2,000,000 places. Comparing each one with all other colours would take 100,000,000 steps, and this can be avoided.
  slow: >-
    Try every colour for every hut that has none, count the groups, and keep the cheapest result.
  pattern: >-
    The price of the rest only depends on the last colour and on how many groups there are. So all beginnings that agree in both are one state.
  build: >-
    Keep a table with the cheapest price for each number of groups and each last colour. For a new hut, look at each colour that it can have. If the last hut has the same colour, the number of groups stays. If it has another one, the number of groups grows by 1, and the price is the cheapest one over all other colours. To get this quickly, find the cheapest colour and the second cheapest price once for each number of groups. Use the second one only if the new colour is the cheapest one itself.
  corners: >-
    A hut that is painted already costs nothing, but it has only one possible colour. Before the first hut, there is no colour, so the first hut always begins a group. If there is only one colour, there can be only one group. It may be impossible.
complexity:
  time: O(n × k × c)
  space: O(k × c)
  why: For each hut and each number of groups, all c colours are looked at twice.
method:
  name: Best and second best of the row before
  spot:
    - One choice for each item in order
    - Neighbours with different choices cost something
    - The best of all other choices is needed
  steps:
    - Keep a table over the last choice.
    - Find the best and the second best value.
    - Use the second one if the best has the same choice.
    - Update the table item by item.
  why: >-
    Look at a best way to paint the first huts, with a fixed colour for the last one and a fixed number of groups. Take away the last hut. What is left ends with the same colour and has as many groups, or it ends with another colour and has one group less. In both cases, it must be the cheapest one of its kind, or the whole way could be made cheaper. So the table is right if it was right for one hut less. The cheapest value over all other colours is the overall cheapest one, unless this belongs to the new colour itself. In that case, the second cheapest one is right.
ways:
  - name: Try all colours
    time: O(cⁿ)
    note: For about six huts. Good for testing.
  - name: Compare with all colours
    time: O(n × k × c²)
    note: The same table, but for each new colour, all old colours are looked at.
  - name: Best and second best
    time: O(n × k × c)
    note: One look before each row saves a factor c.
tips:
  - Ask what the future needs to know about the past. Each such value becomes a part of the table.
  - For "the best of all others", the best and the second best are enough.
  - Use a very large number for states that are not possible, and check for it at the end.
twists:
  - change: The number of groups does not matter, but neighbours must have different colours.
    then: Leave out the number of groups and the case with the same colour.
  - change: There may be at most k groups.
    then: Take the cheapest value over all numbers of groups up to k.
  - change: There are thousands of huts and groups.
    then: The price often falls more and more slowly with more groups. Then a fixed price for each group can replace the second part of the table.
practice:
  name: Paint House III
  url: https://leetcode.com/problems/paint-house-iii/
bug:
  hints:
    - In the samples, the broken code finds no cheaper way by mistake.
    - Try two huts, only one colour, and exactly two groups. Is this possible?
  broken: 'const other = best'
  fixed: 'const other = colour === cheapest ? second : best'
  why: A new group must have another colour than the one before. The broken line also takes the same colour, so one group is counted as two.
---
At the beach, there are `n` huts in a row. Some of them have a colour already, and the others have none. There are `c` colours with the numbers `1` to `c`.

You want to paint all huts that have no colour. For each hut and each colour, you know the price. Huts that have a colour already stay as they are.

A group is a stretch of huts next to each other that all have the same colour, and it is as long as possible. For example, the colours 1, 1, 2, 1 form three groups. In the end, there must be exactly `k` groups.

What is the cheapest way to do this?

## Input

The first line has `n`, `c` and `k`. The second line has `n` numbers, the colours of the huts, and `0` means that a hut has no colour. Then `n` lines follow with `c` numbers each. Line `i` has the prices for hut `i` with the colours `1` to `c`.

## Output

Print the lowest price. If it is not possible, print `-1`.

## Limits

- `1 ≤ n ≤ 200`, `1 ≤ c ≤ 50` and `1 ≤ k ≤ n`
- each price is from `1` to `1,000,000`
