---
title: Two crabs every evening
level: easy
topic: heaps
added: 2027-01-01T00:20:00+06:00
summary: Each evening, the two strongest crabs fight. Who is left at the end, and how many fights are there?
time: 2
memory: 256
samples: 2
notes:
  - First, 10 fights with 8 and has 2 left. Then 4 fights with 3 and has 1 left. In the last fight, 2 meets 1, and a crab with strength 1 stays.
  - After 6 against 5, there are two crabs with strength 1. They fight, and both of them leave.
hints:
  - Play a small case by hand. Which two numbers do you look for again and again?
  - After a fight, the winner has a new strength and may not be among the strongest any more. Does a list that you sort only once still help?
  - Put all strengths into a heap with the largest one on top. Take out two, and put the difference back if it is not 0. Count the rounds.
quiz:
  options: [greedy, stacks, queues]
  tell: >-
    You always need the two largest items, and new items come back in between. A heap gives you the largest one after every change.
thinking:
  limits: >-
    There are up to 200,000 crabs. Each fight removes at least one crab, so there are at most 199,999 fights. If you sort again for each fight, this is much too slow. In a heap, each fight takes about 3 × 18 steps.
  slow: >-
    Before each fight, sort all strengths, take the last two, and put the difference back.
  pattern: >-
    Only the largest two items matter at any time, and the order of all others is not important yet. This is exactly what a heap keeps for you.
  build: >-
    Push all strengths into a heap with the largest on top. While at least two crabs are left, pop the first and the second one, and add 1 to the number of fights. If the first one is stronger, push the difference. At the end, print the strength of the last crab, or 0, and the number of fights.
  corners: >-
    With one crab, there is no fight at all. If both are equally strong, both leave, so nothing goes back into the heap. At the end, the heap can be empty.
complexity:
  time: O(n × log n)
  space: O(n)
  why: There are at most n - 1 fights, and each one needs two pops and at most one push.
method:
  name: Take the top, change it, put it back
  spot:
    - Always the largest or the smallest item is used next
    - Changed items come back
    - The process ends after few rounds
  steps:
    - Put everything into a heap.
    - Pop the items for this round.
    - Work out what is left of them.
    - Push it back, if there is anything.
  why: >-
    The heap always holds exactly the crabs that are still on the beach, with their current strength. This is true at the start. In each round, the two pops give the two strongest ones, because the top is always the largest item. After the fight, the heap changes in the same way as the beach. At most one crab comes back, so there is at least one crab less after each fight. That is why the process ends, and why there are fewer than n fights.
ways:
  - name: Sort before each fight
    time: O(n² × log n)
    note: Easy to write. Good for testing.
  - name: Sorted list with inserts
    time: O(n²)
    note: Sort once, and find the right place for the winner by halving. Moving the items is still slow in the worst case.
  - name: Count by strength
    time: O(n + s)
    note: If the largest strength s is small, keep a count for each strength and walk down from the top.
  - name: Heap
    time: O(n × log n)
    note: Works for all strengths.
tips:
  - If your language only has a heap with the smallest item on top, push the negative numbers.
  - Sorting once is only enough if nothing changes later.
  - Before you worry about an endless loop, look for a number that gets smaller in each round. Here, it is the number of crabs.
twists:
  - change: The two weakest crabs fight, and the winner gets the sum.
    then: Use a heap with the smallest item on top. This is how you join parts at the lowest cost.
  - change: You may choose who fights, and the last crab should be as weak as possible.
    then: This is a different task. Split the crabs into two groups with sums that are as close as possible.
  - change: Each evening, new crabs arrive.
    then: Push them before the fight. The heap does not care when an item comes.
practice:
  name: Last Stone Weight
  url: https://leetcode.com/problems/last-stone-weight/
bug:
  hints:
    - In the samples, two equal crabs only meet in the very last fight.
    - The strengths are 5, 5 and 3. After the first fight, is there anybody left for the third crab to fight with?
  broken: 'if (first >= second) push(heap, first - second)'
  fixed: 'if (first > second) push(heap, first - second)'
  why: Two equal crabs both leave. The broken line puts a crab with strength 0 back on the beach, and this crab fights again later. So there are too many fights.
---
On a small beach live `n` crabs, and each of them has a certain strength. They do not like each other very much.

Every evening, the two strongest crabs fight. If one of them is stronger, the other one leaves the beach. But the winner is tired and loses as much strength as the other crab had. If both are equally strong, both of them leave.

This goes on until there is at most one crab left. How strong is this crab, and how many fights were there?

## Input

The first line has `n`. The second line has `n` numbers, the strengths of the crabs.

## Output

Print two numbers, the strength of the last crab and the number of fights. If no crab is left, print `0` as the strength.

## Limits

- `1 ≤ n ≤ 200,000`
- each strength is from `1` to `1,000,000,000`
