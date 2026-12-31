---
title: A few of each postcard
level: easy
topic: two-pointers
added: 2026-12-31T01:30:00+06:00
summary: A sorted box holds many equal postcards. Keep at most k of each kind, without using a second box.
time: 1
memory: 256
samples: 2
notes:
  - The third postcard of kind 4 has to go. All others can stay.
  - With k = 1, only one postcard of each kind stays.
hints:
  - The postcards are sorted. Where are all postcards of the same kind?
  - Use two fingers. One reads the next postcard, and the other one shows where the next kept postcard goes. How can you find out quickly whether you have already kept k of this kind?
  - Look at the kept postcard that is k places before the writing finger. If it is of the same kind, then all k postcards from there are, and the new one has to go.
quiz:
  options: [hashing, stacks, binary-search]
  tell: >-
    A sorted list becomes shorter in its own place. One finger reads, another one writes, and both only move to the right.
thinking:
  limits: >-
    There are up to 200,000 postcards. If you take one out and move all later ones each time, this can take 20,000,000,000 moves. Each postcard should be moved only once.
  slow: >-
    Go through the box, and whenever there are too many of a kind, take one out and close the gap. This works for a few thousand postcards.
  pattern: >-
    Kept postcards always form the front part of the box. So you can write there while you read further behind.
  build: >-
    Start with no kept postcards. Read one postcard after another. If fewer than k are kept, keep it. Otherwise, compare it with the kept postcard that is k places before the end of the kept part. If they are equal, skip it. If not, write it at the end of the kept part and make this part one longer.
  corners: >-
    If k is at least as large as the largest group, nothing changes. If all postcards are equal, exactly k stay, or fewer if there are not so many. The comparison must use the kept part, not the places near the reading finger, because these may be overwritten.
complexity:
  time: O(n)
  space: O(1)
  why: The reading finger looks at each postcard once, and each one is written at most once.
method:
  name: Reading finger and writing finger
  spot:
    - A list has to become shorter in its own place
    - The order must stay the same
    - A quick look tells whether an item stays
  steps:
    - Keep the end of the finished part.
    - Read the next item.
    - Decide by looking at the finished part.
    - Write it there if it stays.
  why: >-
    The kept part is sorted, because postcards are taken from a sorted box in their order. Suppose that the kept postcard k places before the end has the same kind as the new one. Everything between them must also be of this kind, so k of them are kept already. If it has another kind, it is smaller, and fewer than k of the new kind are kept. So the test is right in both cases. The writing finger is never ahead of the reading finger, so no postcard is overwritten before it was read.
ways:
  - name: Take out and close the gap
    time: O(n²)
    note: Good for testing.
  - name: Count each kind in a map
    time: O(n)
    note: It also works if the box is not sorted, but it needs extra memory.
  - name: Two fingers
    time: O(n)
    note: No extra memory and very few lines.
tips:
  - Write down in one sentence what the finished part contains. Here, it is the right answer for everything that was read so far.
  - Compare with the finished part, not with the original places. While you write, the original places change.
  - The same two fingers remove zeros, spaces or marked items from a list. Only the test is different.
twists:
  - change: The box is not sorted.
    then: Count how many of each kind are kept in a map, and use this count for the test.
  - change: Kinds with more than k postcards are thrown away completely.
    then: Read a whole group first, and write it only if it is small enough.
  - change: Removed postcards must stay behind the kept ones.
    then: Swap the postcards at both fingers and do not overwrite.
practice:
  name: Remove Duplicates from Sorted Array II
  url: https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/
bug:
  hints:
    - In the samples, no kind with exactly k postcards comes directly after a kind with too many.
    - Take 1 1 1 2 2 with k = 2. What stands at the third place when you read the last postcard?
  broken: 'if (i >= k && cards[i - k] === card) return'
  fixed: 'if (kept >= k && cards[kept - k] === card) return'
  why: The broken line looks k places before the reading finger. But this place may already have been overwritten with a later postcard. Then a postcard seems to be one too many although it is not.
---
A collector has a long box with `n` postcards. They are sorted, so equal postcards stand together. Each kind of postcard has a number.

There are too many equal ones. The collector wants to keep at most `k` postcards of each kind. All others are given away. The kept postcards should stay in the same order.

Which postcards are left?

## Input

The first line has `n` and `k`. The second line has the kinds of the postcards, sorted from small to large.

## Output

Print the number of postcards that are left on the first line. Print their kinds in order on the second line.

## Limits

- `1 ≤ k ≤ n ≤ 200,000`
- each kind is from `1` to `1,000,000,000`
