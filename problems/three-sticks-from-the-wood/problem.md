---
title: Three sticks from the wood
level: medium
topic: two-pointers
added: 2026-12-30T09:20:00+06:00
summary: In how many ways can you choose three sticks that form a triangle, without breaking any of them?
time: 2
memory: 256
samples: 2
notes:
  - The sticks 2, 4 and 5 form a triangle, and so do 4, 5 and 8. In the other two groups, the stick 8 is too long.
  - The two short sticks together are not as long as the long one.
hints:
  - When do three sticks form a triangle? Do you really have to check all three pairs?
  - Only the longest one matters. The two others together must be longer than it. So sort the sticks, and fix the longest one. What do you know about pairs among the shorter ones?
  - Take the shortest and the longest of the rest. If they are long enough together, the longest also works with everything in between. If not, the shortest is of no use with anybody. Either way, one stick is finished.
quiz:
  options: [tries, stacks, fast-powers]
  tell: >-
    You count pairs in a sorted list whose sum is large enough. From both ends inwards, each look decides about one item completely.
thinking:
  limits: >-
    There are up to 4,000 sticks, so there are more than ten billion ways to choose three. But 16 million pairs are fine.
  slow: >-
    Try all groups of three, and test if the two shorter ones are longer than the longest one together.
  pattern: >-
    With the longest stick fixed, you need the number of pairs with a sum above a limit. In a sorted list, two fingers count them in one walk.
  build: >-
    Sort the sticks. For each stick as the longest one, put one finger on the first stick and one on the stick just before it. If both together are longer than the longest one, all sticks from the left finger up to just before the right one also work with the right one. Add their number, and move the right finger inwards. If not, move the left finger inwards.
  corners: >-
    If two sticks are exactly as long as the third one together, they lie flat and form no triangle. Sticks of the same length are still different sticks. With fewer than three sticks, the answer is 0. The count can be about ten billion, so C++ needs 64-bit numbers.
complexity:
  time: O(n²)
  space: O(n)
  why: For each longest stick, the two fingers meet after at most n steps. Sorting is quick compared to this.
method:
  name: Fix the largest, pair up the rest
  spot:
    - Count groups of three with a rule about sums
    - After sorting, one item decides alone
    - All groups are too many, but all pairs are fine
  steps:
    - Sort the items.
    - Fix the largest one of the group.
    - Let two fingers come in from both ends.
    - Count many pairs at once whenever the rule holds.
  why: >-
    Let c be the longest stick, and let a and b be the sticks at the left and the right finger. If a + b is larger than c, every stick between them is at least as long as a, so it also works with b. These are exactly all partners of b that are still open, so b is finished. If a + b is not larger than c, every stick between them is at most as long as b, so none of them works with a, and a is finished. In each step, one stick is finished with all its open pairs counted correctly. So every pair is decided exactly once.
ways:
  - name: Try all groups of three
    time: O(n³)
    note: Good for a few hundred sticks.
  - name: Fix two, search the third
    time: O(n² log n)
    note: For each pair of shorter sticks, search by halving how many longer ones still fit.
  - name: Fix the longest, two fingers
    time: O(n²)
    note: The fastest simple way, with no extra memory.
  - name: Count the lengths
    time: O(n + v²)
    note: If the lengths are at most v and v is small, count how many sticks of each length there are, and use running totals.
tips:
  - Fix the longest one and not the shortest one. With the shortest fixed, a step of a finger does not decide anything.
  - Whenever a rule holds for one pair in a sorted list, ask for which others it must hold as well. Count them all at once.
  - Read carefully if equal is allowed. Here, flat triangles do not count.
twists:
  - change: You want the triangle with the longest way around.
    then: Go through the sorted sticks from the long end, and test three neighbours each time. The first that fit are the best ones.
  - change: You count groups in which no triangle is possible.
    then: Subtract the answer from the number of all groups.
  - change: The triangle must have a right angle.
    then: Compare a × a + b × b with c × c. With the longest one fixed, the same two fingers work.
practice:
  name: Valid Triangle Number
  url: https://leetcode.com/problems/valid-triangle-number/
bug:
  hints:
    - In the samples, no two sticks are exactly as long as a third one together.
    - Can you make a triangle from the sticks 1, 2 and 3?
  broken: 'if (sticks[left] + sticks[right] >= sticks[long]) {'
  fixed: 'if (sticks[left] + sticks[right] > sticks[long]) {'
  why: The broken line also counts groups in which the two shorter sticks lie flat on the longest one. This is a line and not a triangle.
---
On a walk in the forest, you have collected `n` straight sticks. At home, you want to put three of them on the table so that they form a triangle. The sticks touch each other only at their ends, and you do not break any of them.

The triangle must have a real area, so the three sticks may not lie flat on one line.

In how many ways can you choose three sticks for this? Two ways are different if they use different sticks, even if these sticks have the same length.

## Input

The first line has `n`. The second line has the lengths of the sticks.

## Output

Print the number of ways.

## Limits

- `1 ≤ n ≤ 4,000`
- each stick is from `1` to `1,000,000,000` long
