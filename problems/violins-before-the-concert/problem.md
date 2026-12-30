---
title: Violins before the concert
level: hard
topic: heaps
added: 2026-12-30T11:20:00+06:00
summary: Each violin needs some time to repair and is needed at some moment. How many can you finish in time?
time: 3
memory: 256
samples: 2
notes:
  - Repair the violins that need 2, 3 and 1 minutes, in this order. They are ready after 2, 5 and 6 minutes. All four would take 10 minutes, and that is too long for each of them.
  - Each violin is needed before it could be ready.
hints:
  - If you already know which violins you want to repair, in which order would you do it?
  - The one that is needed first comes first. So sort the violins by this moment and decide for each one whether to take it. What do you do when a new one no longer fits?
  - Take it anyway and then give one back. The number stays the same, so give back the one that costs the most time. Keep the chosen times in a heap, so that you find the largest one fast.
quiz:
  options: [strings, segment-trees, geometry]
  tell: >-
    You make a choice for each item in turn, and sometimes you want to take back the worst choice so far. For that, you need the largest of a changing set again and again.
thinking:
  limits: >-
    There are up to 200,000 violins. Trying all sets is impossible, and comparing each violin with all chosen ones takes 40 billion steps.
  slow: >-
    Try each set of violins. For each one, sort by the moment they are needed and check whether all are ready in time.
  pattern: >-
    First find the best order for a fixed choice. Then make the choice step by step and allow yourself to change your mind.
  build: >-
    Sort the violins by the moment they are needed. Go through them and add each one to your list, and add its time to the total. If the total is now later than this moment, remove the violin with the longest time from the list. A heap with the largest value on top does this quickly. In the end, the size of the heap is the number of violins, and the total is the least time for so many.
  corners: >-
    The new violin itself can be the longest one, and then it goes right away. A single violin can already need too long. Several violins can be needed at the same moment. The total can be much larger than a normal integer.
complexity:
  time: O(n log n)
  space: O(n)
  why: Sorting takes n log n steps. Each violin goes into the heap once and leaves it at most once.
method:
  name: Take it and give back the worst
  spot:
    - As many jobs as possible should be done
    - Each job has a length and a latest end
    - All jobs count the same
  steps:
    - Sort by the latest end.
    - Take each job.
    - If it is too late now, give back the longest one.
    - Count what is left.
  why: >-
    For a fixed choice, sorting by the moment of need is best. If two neighbours are in the wrong order, you can swap them, and both are still in time. Now look at the violins up to some point in this order. The list always has the most violins that are possible so far, and among all such lists the least total time. A new violin can raise the number by at most one. If it fits, the number goes up, and no other choice is shorter. If it does not fit, the number cannot go up, and giving back the longest one leaves the least time. A list with less time is never worse for what comes later.
ways:
  - name: Try all sets
    time: O(2^n × n)
    note: Good for about 20 violins.
  - name: Table over the number of violins
    time: O(n²)
    note: For each number of violins, keep the least total time. This is good for some thousand violins.
  - name: Heap with the longest on top
    time: O(n log n)
    note: Keeps only the best list, because all others are never needed.
tips:
  - Always ask for the best order first. Then a hard choice about orders becomes a simple choice about sets.
  - It is easier to take each new item and then remove one than to compare it before you take it.
  - If your language only has a heap with the smallest value on top, put in negative numbers.
twists:
  - change: Each violin brings a different amount of money.
    then: Giving back the longest one is no longer right. If the times are small, use a table over the time.
  - change: All violins need the same time.
    then: No heap is needed. Sort by the moment and take each one that still fits.
  - change: There are two workshops, and each violin must visit both in the same order.
    then: That is a different question about the best order. Sort by a rule that compares the times in both workshops.
practice:
  name: Course Schedule III
  url: https://leetcode.com/problems/course-schedule-iii/
bug:
  hints:
    - In the samples, the answer does not depend on the order in which you look at the violins.
    - One violin needs 3 minutes and must be ready after 3. Another needs 2 minutes and has time until 5. Which one must come first?
  broken: 'violins.sort((one, other) => one[0] - other[0])'
  fixed: 'violins.sort((one, other) => one[1] - other[1])'
  why: The broken line starts with the shortest repairs. But the violin that is needed first must be repaired first, even if it takes longer.
---
Tonight, there are many concerts in the city, and `n` violins are broken. They all come to your workshop. For each one, you know how many minutes the repair takes, and in how many minutes from now it is needed.

You can only work on one violin at a time, and you finish it before you start the next one. A violin that is not ready in time does not help anybody, so you do not even start with it.

How many violins can you repair in time? And how many minutes do you have to work at least for that many?

## Input

The first line has `n`. Each of the next `n` lines has two numbers `t` and `d` for one violin. The repair takes `t` minutes, and it must be finished at most `d` minutes from now.

## Output

Print the largest number of violins that can be ready in time, and the smallest total time in which that many can be repaired.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ t, d ≤ 1,000,000,000`
