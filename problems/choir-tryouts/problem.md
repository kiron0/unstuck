---
title: Choir tryouts
level: medium
topic: heaps
added: 2026-12-28T15:30:00+06:00
summary: The best third of all singers so far get a place. After each singer, find the lowest score that is in.
time: 2
memory: 256
samples: 2
notes:
  - The first three singers fill one place, and the best score wins it. From the fourth singer on there are two places, and 9 and 8 take them.
  - Three singers share one place, and the two best have the same score of 4.
hints:
  - After each singer, only a few people move in or out. Who can they be?
  - Split the singers into two groups, inside and outside. You need the lowest score inside and the highest score outside, again and again.
  - Keep the insiders in a heap with the lowest on top, and the outsiders in a heap with the highest on top. Put the new singer inside, move the lowest insider out, and if there is a free place, let the best outsider in.
quiz:
  options: [binary-search, greedy, fenwick-trees]
  tell: >-
    You ask for the smallest or largest item again and again, while items keep arriving. A heap has it on top. Two heaps that meet at the border keep any fixed share of a growing list.
thinking:
  limits: >-
    200,000 singers and an answer after each one. Sorting again every time is far too slow. Each singer may cost about `log n` steps.
  slow: >-
    Keep one sorted list and insert each new score. Finding the spot is quick, but every insert moves many other scores. Most of that order is never used, because you only look at one place in the list.
  pattern: >-
    You never need the full order. You need the border between inside and outside. On each side of a border, only the nearest item matters, and "nearest item of a changing group" is what a heap gives you.
  build: >-
    Send every new singer through both groups. First inside, then the weakest insider goes out. Now both groups are correct for the old number of places. When the number of places grows, the best outsider moves in. The top of the inside heap is the answer.
  corners: >-
    When a new place opens, the newcomer does not get it for free. Someone who was turned away earlier may have a better score. Round the number of places up, so that the very first singer is in.
complexity:
  time: O(n log n)
  space: O(n)
  why: At most two pushes and two pops per singer.
method:
  name: Two heaps that meet at a border
  spot:
    - Items keep arriving, and you need an answer after each one
    - The answer is a fixed place in the sorted order
    - You never need the rest of the order
  steps:
    - Keep a heap for the inside with its worst item on top, and a heap for the outside with its best item on top.
    - Send each new item into the inside, and push the worst insider out.
    - If the inside is allowed to grow, bring in the best outsider.
    - Read the answer from the top of the inside.
  why: >-
    After each step, nobody inside is worse than anyone outside. A new item passes through both tops, so this stays true. And when the sizes are right too, the inside holds exactly the best ones.
ways:
  - name: Sort again after each item
    time: O(n² log n)
    note: Only for a few thousand items.
  - name: Insert into one sorted list
    time: O(n²)
    note: Finding the place is quick, and moving the rest is not.
  - name: Two heaps
    time: O(n log n)
    note: A few pushes and pops for each item.
tips:
  - Let every item take the same way through both heaps. Special cases, such as "goes outside if it is small", are where mistakes live.
  - If your language only has a heap with the smallest on top, store the negative numbers for the other one.
  - 'After each step, check in your head: are the sizes right, and is the border right?'
twists:
  - change: The middle item of all so far
    then: The same two heaps with equal sizes. This is the running median.
  - change: Old items leave again
    then: Mark them as gone, and drop them when they reach the top of a heap.
  - change: The share changes at every step
    then: Two heaps move one item at a time. For big jumps, use a Fenwick tree over the scores and search for the place.
practice:
  name: Find Median from Data Stream
  url: https://leetcode.com/problems/find-median-from-data-stream/
bug:
  hints:
    - In the first sample, the fourth singer is the best one. Make the fourth singer the worst one.
    - Who should take a place that has just opened?
  broken: if (inside.length > Math.ceil((i + 1) / 3)) push(outside, -pop(inside))
  fixed: push(outside, -pop(inside))
  why: When a new place opens, the broken line lets the newcomer keep it. The place belongs to the best singer who is still outside, and that can be someone who sang much earlier.
---
A choir has open tryouts. The singers come one after another, and each one gets a score.

After `i` singers, the best third of them, rounded **up**, have a place for now. So there is one place after 1, 2 or 3 singers, two places after 4, 5 or 6, and so on. When scores are equal, it does not matter who gets the place.

After each singer, find the lowest score among those who have a place.

## Input

The first line has `n`. The second line has the scores, in the order of the tryouts.

## Output

Print `n` numbers on one line, the lowest score with a place after each singer.

## Limits

- `1 ≤ n ≤ 200,000`
- Every score is between `1` and `1,000,000,000`
