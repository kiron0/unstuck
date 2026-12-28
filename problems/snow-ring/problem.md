---
title: Snow ring
level: hard
topic: dynamic-programming
added: 2026-12-28T15:50:00+06:00
summary: Snow piles stand around a square. Push neighbours together until one is left, with the least effort.
time: 2
memory: 256
samples: 2
notes:
  - Push 1 and 2 together for 3, then 3 and 3 for 6, then 6 and 4 for 10. That is 19 in total.
  - One pile is already one pile.
hints:
  - Think about the very last push. What do the two piles in it look like?
  - Each of them came from a stretch of neighbouring piles. If you know the best effort for every shorter stretch, you can try every place for the last cut.
  - A stretch may also cross the end of the list, because the piles stand in a ring. Write the list twice in a row, and look at every stretch of `n` piles in it.
quiz:
  options: [greedy, heaps, segment-trees]
  tell: >-
    Neighbours merge into stretches, and every stretch was once two shorter ones. The best answer for a stretch comes from the best answers inside it. That is dynamic programming over intervals.
thinking:
  limits: >-
    Only 200 piles. A limit this small is an invitation to try something with `n³` steps. The ring makes it a few times larger, and that still fits.
  slow: >-
    Try every order of pushes. Different orders often lead to the same piles, for example when you push on the left first or on the right first. The same stretches are solved again and again.
  pattern: >-
    Always pushing the two smallest neighbours looks right, but it can block a better plan later. When local choices fail, ask what the last step looks like. The last push joins two finished stretches, and they do not influence each other.
  build: >-
    Let `best[start][end]` be the least effort for the piles from `start` up to `end`. Try each cut between them, add the two sides, then add the total size for the last push. Go from short stretches to long ones. For the ring, double the list and take the best stretch of length `n`.
  corners: >-
    A single pile costs nothing. Do not forget the stretches that cross the end of the list, since the ring has no real beginning. Use running totals for the sizes, or the sums alone will cost another factor of `n`.
complexity:
  time: O(n³)
  space: O(n²)
  why: About 2n² stretches, each with up to n cuts.
method:
  name: Think of the last step
  spot:
    - Neighbours are merged or removed one after another
    - The order changes the cost
    - '`n` is at most a few hundred'
  steps:
    - Look at the last step. It splits the stretch into two parts that have nothing to do with each other.
    - Let `best` be the cost for each stretch, and try each place for the last cut.
    - Go from short stretches to long ones, so that the parts are ready.
    - For a ring, write the list twice and take the best stretch of the full length.
  why: >-
    The two piles of the last push come from two neighbouring stretches. The pushes in one of them never change the cost in the other. So for a fixed cut, both should be as cheap as possible, and trying each cut covers all plans. In a ring, `n - 1` pushes leave one gap that is never closed, and the doubled list tries every gap.
ways:
  - name: Try every order
    time: exponential
    note: Up to about 8 piles.
  - name: The two smallest neighbours first
    time: O(n²)
    note: Sounds good, and is wrong.
  - name: Every stretch, every cut
    time: O(n³)
    note: About 5 million steps for 200 piles.
tips:
  - The outer loop runs over the length. If it runs over the start, some parts are not ready yet.
  - Use running totals, so that the size of a stretch takes one step.
  - Test a single pile, two piles, and a list where the first and the last pile are the smallest.
twists:
  - change: Any two piles may be pushed together, not only neighbours
    then: Then the two smallest first is right. A heap does it.
  - change: Balloons that burst
    then: Ask which one bursts last in a stretch. Its neighbours are then known.
  - change: Thousands of piles in a row
    then: The best cut moves only to the right as the stretch does. Use this to try fewer cuts.
practice:
  name: Slimes
  url: https://atcoder.jp/contests/dp/tasks/dp_n
bug:
  hints:
    - The samples also work for piles in a straight row. Try `1 9 9 1`.
    - Which two piles in that list are neighbours, although they stand at opposite ends of it?
  broken: return best[0][n]
  fixed: "return Math.min(...ring.map((_, start) => best[start][start + n]))"
  why: The broken line looks at only one way to cut the ring open, between the last pile and the first. The best plan may push exactly these two together early.
---
After a snowfall, `n` piles of snow stand in a **ring** around a square. The caretaker wants a single pile.

In one push, two neighbouring piles become one. The effort is the size of the new pile. The ring closes again after every push, so the first and the last pile are neighbours too.

Find the lowest total effort.

## Input

The first line has `n`. The second line has the size of each pile, in order around the ring.

## Output

Print the lowest total effort.

## Limits

- `1 ≤ n ≤ 200`
- Every pile has a size between `1` and `1,000,000`
