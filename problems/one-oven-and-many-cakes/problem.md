---
title: One oven and many cakes
level: medium
topic: heaps
added: 2027-01-01T05:20:00+06:00
summary: Orders come in during the day. When the oven is free, the waiting cake with the shortest time goes in. Find the order.
time: 3
memory: 256
samples: 2
notes:
  - Cake 2 is ordered first and bakes until minute 5. Now cakes 1 and 3 are waiting. Cake 3 needs only 3 minutes, so it is next.
  - Both cakes are ordered at the same time and need the same time. So cake 1 goes first.
hints:
  - Play the day step by step. At which moments does something have to be decided?
  - Only when the oven gets free. Then you must know all cakes that were ordered until now, and take the shortest one. Which tool gives you the smallest item of a group that changes all the time?
  - Sort the orders by time. When the oven is free, put all orders that have come in by now into a heap, and take out the smallest one. If the heap is empty, let the clock jump to the next order.
quiz:
  options: [queues, greedy, binary-search]
  tell: >-
    New items keep coming in, and again and again you need the smallest one that is there right now. This is exactly the work of a heap.
thinking:
  limits: >-
    There are up to 200,000 orders. If you looked at all waiting orders each time the oven gets free, this could be 20,000,000,000 steps. Baking can take 1,000,000,000 minutes, so you cannot go through the day minute by minute either.
  slow: >-
    Each time the oven is free, go through all orders, and take the shortest one that has come in and is not baked yet.
  pattern: >-
    The rule is fixed, so nothing has to be optimised. You only have to play the day, but quickly. Between two moments when the oven gets free, nothing is decided. So the clock can jump.
  build: >-
    Sort the cakes by the time of the order. Keep a clock, a heap and a finger on the next order. If the heap is empty, set the clock to the next order if this one is later. Move all orders up to the clock into the heap. Take out the cake with the shortest time, write it down, and add its time to the clock. Repeat until all cakes are baked.
  corners: >-
    Several orders can come in while one cake is in the oven, so move all of them. An order that comes in at the very moment when the oven gets free already counts. If two cakes need the same time, the smaller number goes first. The clock can go up to about 200,000,000,000,000.
complexity:
  time: O(n × log n)
  space: O(n)
  why: Each cake goes into the heap once and comes out once, and the orders are sorted once.
method:
  name: Jumping clock and a heap of waiting jobs
  spot:
    - One machine and jobs that arrive over time
    - A fixed rule says which waiting job is next
    - The times are far too large to count minute by minute
  steps:
    - Sort the jobs by arrival.
    - If nobody waits, jump to the next arrival.
    - Move all jobs that have arrived into the heap.
    - Take the best one, and move the clock to its end.
  why: >-
    The oven never stands empty while a cake is waiting. So a new cake goes in at the end of the last one, or at the moment of the next order if nobody waits. The clock takes exactly these values. At each of them, the heap holds all cakes that have been ordered and are not baked. This is true because the orders are sorted, so the finger stops at the first one that is still in the future. The top of the heap is the cake with the shortest time, and with the smallest number among equal ones. So each choice is the one that the rule asks for, and the whole list is right.
ways:
  - name: Look at all orders
    time: O(n²)
    note: Good for testing.
  - name: Sorted list of waiting cakes
    time: O(n²)
    note: Finding the place is fast, but moving the other entries takes time. For some thousand cakes, it is fine.
  - name: Heap
    time: O(n × log n)
    note: Many languages have one ready to use.
tips:
  - If only certain moments count, let the clock jump from one to the next.
  - You can pack the time and the number into one key, time × 1,000,000 + number. Then the heap needs only plain numbers.
  - Look at the moment when nobody waits. Many simulations get stuck there.
twists:
  - change: There are several ovens.
    then: Add a second heap with the moments when each oven gets free.
  - change: The baker may stop a cake for a shorter one and go on later.
    then: Then each new order is also a moment to decide. Put the rest of the time back into the heap.
  - change: The cake that was ordered first goes first.
    then: No heap is needed. A plain queue is enough.
practice:
  name: Single-Threaded CPU
  url: https://leetcode.com/problems/single-threaded-cpu/
bug:
  hints:
    - In the samples, it never matters if a second new order is noticed too late.
    - Two orders come in while the first cake is in the oven, and the later one is shorter. Which cakes are in the heap when the oven gets free?
  broken: 'if (next < n && orders[next].start <= clock) push(heap, orders[next++].key)'
  fixed: 'while (next < n && orders[next].start <= clock) push(heap, orders[next++].key)'
  why: The broken line moves only one new order into the heap. The others are missing when the next cake is chosen.
---
A baker has a single oven, and only one cake fits in. During the day, `n` orders come in. For each cake, you know the minute of the order and how many minutes it has to bake.

A cake cannot be started before it is ordered. Whenever the oven is free and at least one cake is waiting, the baker puts in the one with the shortest baking time. If several of them need the same time, the one with the smallest number goes first. A cake stays in the oven until it is done.

An order that comes in just when the oven gets free is already waiting. Changing the cake takes no time.

In which order are the cakes baked?

## Input

The first line has `n`. Each of the next `n` lines has two numbers for cakes `1` to `n`, the minute of the order and the baking time.

## Output

Print the numbers of the cakes in the order in which they are baked.

## Limits

- `1 ≤ n ≤ 200,000`
- each of the two numbers of a cake is from `1` to `1,000,000,000`
