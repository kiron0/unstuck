---
title: All the red chairs together
level: medium
topic: two-pointers
added: 2027-01-01T18:14:00+06:00
summary: Red and white chairs stand in a circle. How few swaps bring all the red chairs next to each other?
time: 1
memory: 256
samples: 2
notes:
  - There are three red chairs. The places 3, 4 and 5 already have two of them. Swap the red chair at place 1 with the white one at place 4.
  - The two red chairs are next to each other already.
hints:
  - In the end, how long is the stretch with the red chairs? Suppose somebody tells you where it starts. How many swaps do you need then?
  - Each white chair inside of the stretch must go out, and each red one outside must come in. One swap does both. How can you see the number of swaps?
  - So you need the stretch of this length with the fewest white chairs. Move a window around the circle, and change the count only at both ends.
quiz:
  options: [prefix-sums, greedy, queues]
  tell: >-
    The stretch always has the same length, and you look for the best place. When the window moves by one chair, only one chair comes in and one goes out.
thinking:
  limits: >-
    There are up to 200,000 chairs. Counting every stretch anew can take 10,000,000,000 steps. A window that moves needs only one small change for each start.
  slow: >-
    For each start, go through the whole stretch and count the white chairs.
  pattern: >-
    The number of red chairs never changes, so the length of the final stretch is known from the beginning. Only its place is open, and there are n places.
  build: >-
    Count the red chairs. This is the length of the window. Count the red chairs in the first window. Then move the window chair by chair, add the new one and subtract the old one. Places after the end go on at the beginning. The answer is the number of all red chairs minus the largest number in one window.
  corners: >-
    The best stretch can go over the end of the line, since the chairs stand in a circle. There may be no red chair at all, or only red ones. Then no swap is needed.
complexity:
  time: O(n)
  space: O(n)
  why: The window moves n times, and each move changes two values.
method:
  name: Window of a fixed length around a circle
  spot:
    - Equal items should stand together
    - Any two items can be swapped
    - The final length is known
  steps:
    - Count the items. This is the length.
    - Count what is right in the first window.
    - Move the window and change both ends.
    - Keep the best window.
  why: >-
    Choose one place for the final stretch. It has room for exactly all red chairs. If w white chairs are inside, then exactly w red ones are outside. Each swap can remove at most one white chair from the stretch, so at least w swaps are needed. And w swaps are enough, because you can swap each white chair inside with a red one outside. So the number for this place is exactly w. The final stretch must be at one of the n places, and the window looks at all of them. Therefore the smallest w is the answer.
ways:
  - name: Count each stretch anew
    time: O(n²)
    note: Right, but slow if there are many red chairs.
  - name: Running totals
    time: O(n)
    note: With totals over the row written twice, each stretch is one subtraction. Needs more memory.
  - name: Window that moves
    time: O(n)
    note: Only one number is changed for each move.
tips:
  - Before you think about moves, ask what the final picture looks like. Often only few things are open.
  - For a circle, take the place modulo n. Then you do not need to copy the row.
  - If a swap repairs two places at once, count only one of the two kinds.
twists:
  - change: Only neighbours can be swapped.
    then: Now the distance counts, and the red chairs move towards the middle one of them. Try each place where the circle can be cut, and use sums of the places.
  - change: The chairs stand in a line and not in a circle.
    then: Stop when the window reaches the last chair.
  - change: There are three colours, and each colour should be together.
    then: Try the orders of the colours and the start. For each try, count which colour stands in which stretch. Direct swaps come first, then circles of three.
practice:
  name: Minimum Swaps to Group All 1's Together II
  url: https://leetcode.com/problems/minimum-swaps-to-group-all-1s-together-ii/
bug:
  hints:
    - In the samples, the best stretch does not go over the end of the line.
    - The first and the last chair are red, and all others are white. Are the red chairs together?
  broken: 'for (let start = 0; start + red < n; start++) {'
  fixed: 'for (let start = 0; start < n; start++) {'
  why: The chairs stand in a circle, so a stretch can begin near the end and go on at the beginning. The broken loop never looks at such stretches.
---
For a party, `n` chairs stand in a circle. Some are red and the others are white. All the red chairs should be next to each other, without a white one between them.

In one swap, two chairs change their places. They can be anywhere in the circle.

What is the smallest number of swaps?

## Input

The first line has `n`. The second line has `n` numbers, one for each chair around the circle: `1` for a red chair and `0` for a white one. The last chair stands next to the first one.

## Output

Print the smallest number of swaps.

## Limits

- `1 ≤ n ≤ 200,000`
