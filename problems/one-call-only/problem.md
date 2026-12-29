---
title: One call only
level: easy
topic: queues
added: 2026-12-29T07:19:00+06:00
summary: A radio show has a prize for the first number that has called only once. Say who is in front after each call.
time: 1
memory: 256
samples: 2
notes:
  - After two calls, number 5 is in front. It calls again and is out, so number 8 is in front. After the last call, number 8 is still there.
  - The number calls twice, and nobody else is left.
hints:
  - After each call, you could go through all calls from the start. Which numbers do you look at again and again, although they can never win any more?
  - A number that has called twice is out forever. So it is enough to throw it away once.
  - Keep the numbers in a queue, in the order of their first call, and count the calls of each number. After each call, remove numbers from the front as long as they have called more than once.
quiz:
  options: [binary-search, two-pointers, greedy]
  tell: >-
    The oldest candidate wins, new ones come in at the back, and those who are out leave at the front. That is a line of people waiting.
thinking:
  limits: >-
    There are 200,000 calls, and you need an answer after each one. With a full search for each answer, that can be 20 billion steps.
  slow: >-
    For each answer, go through the calls from the start, and count for each number how often it has called. The numbers at the start are checked again every time.
  pattern: >-
    The answer only ever moves forward. A number that called twice never gets back into the game, and new numbers join at the end. So the front of the line only has to be cleaned a little after each call.
  build: >-
    Count the calls of each number in a map. When a number calls for the first time, put it at the end of the queue. Then look at the front. While the number there has called more than once, remove it. What is now in front is the answer, or 0 if the queue is empty.
  corners: >-
    A number can be out while it is still in the middle of the queue. Leave it there, and remove it when it gets to the front. Then several numbers may have to go at once, so use a loop and not a single check. If the queue is empty, a later call can fill it again.
complexity:
  time: O(n)
  space: O(n)
  why: Each number enters the queue once and leaves it at most once. So all removals together take at most n steps.
method:
  name: Queue with late removal
  spot:
    - You always need the oldest item that is still valid
    - Items can become invalid, but never valid again
    - New items come in at the end
  steps:
    - Put each new item at the end of the queue.
    - Store in a map whether an item is still valid.
    - Before each answer, remove invalid items from the front.
    - Read the answer at the front.
  why: >-
    The queue has all numbers in the order of their first call, except those that were removed. Only numbers with two or more calls are removed, and they can never win again. So the right answer is always still in the queue. All numbers before it have called more than once, so the loop removes them and stops exactly there.
ways:
  - name: Search from the start each time
    time: O(n²)
    note: Fine up to about 5,000 calls.
  - name: A queue with late removal
    time: O(n)
    note: Two simple parts, a list and a map.
  - name: A linked list with a map to its nodes
    time: O(n)
    note: Removes a number at the moment of its second call. More code, but no invalid items are left. In Python, an ordered dictionary does this.
tips:
  - In TypeScript, `shift` can be slow for long lists. Keep the list and move an index forward.
  - It is often easier to mark something as invalid now and remove it later. The same trick works with heaps.
  - Count the total work and not the work of one step. A long loop is fine if it can happen only rarely.
twists:
  - change: Wanted is the last number that has called only once
    then: Use a stack in place of the queue, and clean it at the top.
  - change: Only the last hour counts
    then: Calls also leave the count when they get too old. Then a number can become valid again, so put it in once more.
  - change: The first number with exactly two calls
    then: Put a number into the queue at its second call, and remove it when it has called three times.
practice:
  name: First Unique Character in a String
  url: https://leetcode.com/problems/first-unique-character-in-a-string/
bug:
  hints:
    - In the samples, at most one number has to leave the queue after each call.
    - The second number in the queue is out as well. What happens when the first one leaves?
  broken: 'if (calls.get(line[front])! > 1) front++'
  fixed: 'while (calls.get(line[front])! > 1) front++'
  why: A number can be out long before it gets to the front. When the number before it leaves, it must be removed at once too, so one check is not enough.
---
A radio show gives a prize to the caller who has the patience to call only once. After each call, the host looks at the list of all calls so far. In front is the number that called first, among all numbers that have called exactly once.

There are `n` calls. Say after each one which number is in front.

## Input

The first line has `n`. The second line has the number of each caller, in the order of the calls.

## Output

Print one line for each call, the number that is in front after it. Print `0` if there is no number with exactly one call.

## Limits

- `1 ≤ n ≤ 200,000`
- Every number is between `1` and `1,000,000,000`
