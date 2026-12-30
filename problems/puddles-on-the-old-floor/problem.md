---
title: Puddles on the old floor
level: hard
topic: heaps
added: 2026-12-30T07:20:00+06:00
summary: Rain falls on a floor of stone blocks with different heights. How much water stays on it?
time: 2
memory: 256
samples: 2
notes:
  - The block with height 1 is surrounded by the heights 5, 5, 6 and 3. Water can stand up to 3, so 2 units stay on it.
  - From each block, the water finds a way down to the border.
hints:
  - Water on a block runs away along the best way to the border. What does "best" mean here, and which block on this way decides how high the water can stand?
  - Begin at the border, where nothing can stay. Which block of the border should you look at first, if you want to be sure about its neighbours?
  - Take the lowest one. Its neighbour can hold water up to this height, and no other way is better. Then the neighbour becomes a part of the border, with its own height or the height of the water, whichever is larger.
quiz:
  options: [two-pointers, tries, fast-powers]
  tell: >-
    You always need the lowest place of a border, and the border changes with each step. This calls for something that hands out the smallest item quickly.
thinking:
  limits: >-
    There are up to 90,000 blocks. Looking for the best way to the border for each block by itself takes billions of steps.
  slow: >-
    Fill everything with water up to the sky. Then let each block run down to the level of its lowest neighbour, again and again, until nothing changes.
  pattern: >-
    The water level of a block is decided by the highest block on its best way out. If you come in from the border and always at the lowest place, you find each level at the first visit.
  build: >-
    Put all border blocks into a heap with their heights. Take out the lowest one, which has the level s. For each neighbour that was not visited yet, add s minus its height to the answer if this is positive. Then put it into the heap with the larger one of s and its height. Go on until the heap is empty.
  corners: >-
    Water does not run diagonally between blocks. Nothing can stay on the border itself. If the floor has only one or two rows, the answer is 0. A block with water must go into the heap with the level of the water, not with its own height.
complexity:
  time: O(n × m × log(n × m))
  space: O(n × m)
  why: Each block enters the heap once and leaves it once. The rest is a look at its four neighbours.
method:
  name: Come in from the lowest border
  spot:
    - Something flows out over the lowest point of a border
    - The value of a place is the best way out, measured by its worst step
    - A grid with heights
  steps:
    - Put the whole border into a heap.
    - Take out the lowest item.
    - Fix the values of its new neighbours.
    - Put them into the heap as a part of the border.
  why: >-
    The blocks in the heap form a closed ring around everything that was not visited yet. All water from inside must cross this ring somewhere. Let s be the lowest level on it. A neighbour of this place can let its water out at the level s, and nowhere lower, because each way out crosses the ring at a level of at least s. So its level is the larger one of s and its own height, and this is final. After that, the ring is still closed, because the block has taken the place of the old one.
ways:
  - name: Let it run down step by step
    time: O((n × m)²)
    note: Simple, and good for checking small floors.
  - name: Heap from the border
    time: O(n × m × log(n × m))
    note: Each block gets its final level at the first visit.
  - name: Heap and a list for wet blocks
    time: O(n × m × log(n × m))
    note: Blocks that are not higher than the current level do not need the heap. A simple list is enough for them, which is faster in practice.
  - name: Join blocks from low to high
    time: O(n × m × log(n × m))
    note: Raise the water level and join blocks into groups. A group that touches the border does not hold any more water.
tips:
  - In a single row of walls, two fingers from both sides are enough. In a grid, the border has many places, so you need the heap.
  - Think of the search for shortest ways. Here, the cost of a way is its highest block and not a sum.
  - Mark a block as visited when it enters the heap, or it is counted twice.
twists:
  - change: Water can also run diagonally.
    then: Look at eight neighbours in place of four. The rest stays the same.
  - change: There is a hole in one of the blocks.
    then: Water that reaches the hole is gone. Put this block into the heap at the start, together with the border.
  - change: How high would the water stand if it rained only a little?
    then: Then it matters where each drop runs, and this is a much harder task.
practice:
  name: Trapping Rain Water II
  url: https://leetcode.com/problems/trapping-rain-water-ii/
bug:
  hints:
    - In the samples, no puddle is larger than one block.
    - Two low blocks lie next to each other in the middle of high ones. How high does the water stand on the second one?
  broken: 'push(open, heights[next] * cells + next)'
  fixed: 'push(open, Math.max(level, heights[next]) * cells + next)'
  why: The broken line puts a wet block into the heap with its own low height. Then its neighbours think that their water can run out there.
---
In an old castle without a roof, the floor is made of stone blocks. They stand in `n` rows with `m` blocks each. Over the centuries, some blocks have sunk, so they have different heights.

It rains for days, until no more water can stay on the floor. Water runs from a block to a neighbour in the same row or column if the water there is lower. At the border, it runs off the floor and is gone.

Each block is one unit wide and one unit long. How many units of water stay on the floor?

## Input

The first line has `n` and `m`. Each of the next `n` lines has the heights of the blocks in one row.

## Output

Print the amount of water on the floor.

## Limits

- `1 ≤ n, m ≤ 300`
- each height is from `0` to `1,000,000`
