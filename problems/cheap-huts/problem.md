---
title: Cheap huts
level: medium
topic: queues
added: 2026-12-29T01:17:00+06:00
summary: A hiker can pass only a few huts a day, and some huts are closed. Find the cheapest way to the end of the trail.
time: 2
memory: 256
samples: 2
notes:
  - Sleep in hut 2 for 1 coin, then in hut 4 for 5 coins. Hut 1 in place of hut 2 would also work, but it costs more.
  - On the first day the hiker can only reach hut 1. The next open hut is three places further, and that is too far.
hints:
  - Suppose you know the lowest total for each hut up to number 9. How do you get the lowest total for hut 10?
  - It is the price of hut 10 plus the smallest total of the last `k` huts. The next hut needs almost the same `k` totals. Which of them can you forget for good?
  - Keep the huts that can still be the best in a queue, with rising totals. New huts push out dearer ones at the back, and huts that are too far away leave at the front.
quiz:
  options: [greedy, binary-search, prefix-sums]
  tell: >-
    Each total needs the smallest value of the last k totals, and this window moves by one place each time. The queue of candidates finds it at the front.
thinking:
  limits: >-
    200,000 huts, and up to 200,000 huts a day. To look back at every hut in reach can take 20 billion steps. You have time for a few steps per hut.
  slow: >-
    For each hut, look at the totals of the `k` huts before it and take the smallest. The next hut looks at the same totals again, with one new and one gone.
  pattern: >-
    Two ideas meet here. The best total for a hut depends only on the totals before it, so you can fill a list from left to right. And the smallest value of a moving window comes from a queue in which older and dearer huts are thrown away.
  build: >-
    Let `total[i]` be the least money when the hiker sleeps in hut `i`. The village at the start is place `0` with a total of `0`. For each hut, drop the front of the queue if it is more than `k` places back. The front is now the best place to come from. Then remove dearer places at the back, and add the new hut.
  corners: >-
    A closed hut never enters the queue, so the queue can run empty. Then the hut cannot be reached, and it must stay out as well. The last hut can be closed too. The totals can be far above 2^31.
complexity:
  time: O(n)
  space: O(n)
  why: Each hut enters the queue at most once and leaves it at most once.
method:
  name: A list of best totals with a queue
  spot:
    - Each step may go up to k places ahead
    - The best result for a place is its own value plus the best of the last k results
    - The direct loop over k places is too slow
  steps:
    - Write down the simple rule with the loop over the last k places.
    - Put the results into a queue, not the given values.
    - Before you use the front, drop it if it is too far away.
    - After you know a new result, remove the weaker ones at the back and add it.
  why: >-
    The simple rule is correct, because the last step into a hut starts at one of the k places before it, and the way up to there should be as cheap as possible. The queue gives the same minimum. A place leaves early only if a later place is at least as cheap, and that one stays in reach for longer.
ways:
  - name: Look back at all k places
    time: O(n × k)
    note: Fine while n × k is below about 100 million.
  - name: A heap of totals
    time: O(n log n)
    note: Throw away the top while it is too far back.
  - name: A queue with rising totals
    time: O(n)
    note: The shortest code of the fast ones.
tips:
  - Write the slow rule first. The queue only replaces the inner loop.
  - Order matters. Drop old places, read the front, clean the back, then add.
  - Test with `k = 1`, with `k = n`, and with a closed hut at the end.
twists:
  - change: Each night also costs a fixed fee
    then: Add the fee to every price. Nothing else changes.
  - change: Find the way with the fewest nights
    then: Jump as far as you can each day. If that hut is closed, take the last open one before it.
  - change: The hiker needs exactly `m` nights
    then: Do one round for each night, with a fresh queue on the totals of the round before.
practice:
  name: Jump Game VI
  url: https://leetcode.com/problems/jump-game-vi/
bug:
  hints:
    - In the samples, the best way never needs a full day of `k` huts.
    - The hiker is at hut 7 and may pass 3 huts a day. From which huts can they come?
  broken: if (queue[front] <= hut - k) front++
  fixed: if (queue[front] < hut - k) front++
  why: The place exactly k huts back is still in reach. The broken line throws it away one day too early.
---
A long trail starts in a village and passes `n` huts, numbered from `1` to `n`. A hiker wants to go from the village to hut `n`.

Each day, the hiker walks to one of the next `k` huts and sleeps there. From the village this can be any of the huts from `1` to `k`. Every hut has its own price for a night, and some huts are closed.

Find the least money the hiker needs. The last night in hut `n` must be paid as well.

## Input

The first line has `n` and `k`. The second line has the price of each hut, or `-1` if the hut is closed.

## Output

Print the least total price, or `-1` if the hiker cannot reach hut `n`.

## Limits

- `1 ≤ k ≤ n ≤ 200,000`
- Every price is between `1` and `1,000,000,000`
