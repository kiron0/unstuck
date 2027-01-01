---
title: The slowest rower sets the pace
level: hard
topic: heaps
added: 2027-01-01T23:18:00+06:00
summary: A boat is as good as the strength of its k rowers times the smallest pace among them. Find the best crew.
time: 2
memory: 256
samples: 2
notes:
  - Take the second and the third rower. Their strength is 2 + 6 = 8 together, and the smaller pace is 4. This gives 8 × 4 = 32.
  - All three must row. Their strength is 6 together, and each of them has the pace 2.
hints:
  - Two things pull in different directions. What becomes easy if you know who is the slowest rower of the crew?
  - Suppose the slowest rower is fixed. Who may sit in the boat with them, and which k - 1 of these people do you take?
  - Go through the rowers from the fastest pace to the slowest. Then everybody seen so far is allowed. How can you keep the k strongest ones while new people arrive?
quiz:
  options: [dynamic-programming, binary-search, two-pointers]
  tell: >-
    The value is a sum times a smallest number. After sorting by one of them, only the k largest of the other ones must be kept while new ones arrive.
thinking:
  limits: >-
    There are up to 200,000 people, and k can be large too. All crews are far too many. Sorting, and a heap with one step for each person, is fast enough.
  slow: >-
    Try all crews of k people, and compute the value for each one.
  pattern: >-
    Fix the smallest pace, and the other half of the question is simple. Then only the largest strengths count.
  build: >-
    Sort the people by their pace, the fastest first. Go through them, and keep the strengths of the chosen people in a heap with the smallest one on top, together with their sum. Add each new person. If there are more than k people now, remove the weakest one. As soon as there are k people, multiply the sum by the pace of the newest person, and keep the best value.
  corners: >-
    A crew with fewer than k people does not count, even if its value would be higher. The newest person may be the one who is removed at once. Then the product is not larger than the real value of the crew, so nothing wrong can win. Strength or pace can be 0. The result can be larger than usual whole numbers in some languages.
complexity:
  time: O(n × log(n))
  space: O(n)
  why: Sorting takes this time, and each person goes into the heap once and out at most once.
method:
  name: Fix the smallest one, keep the k largest
  spot:
    - A sum is multiplied by a smallest value
    - Exactly k items are chosen
    - Each item has two numbers
  steps:
    - Sort by the value whose smallest one counts.
    - Go from the largest to the smallest.
    - Keep the k largest of the other values in a heap.
    - Compute the product at each step.
  why: >-
    Look at the best crew and at its member who comes last in the sorted order. This person has the smallest pace of the crew. When we get to this person, all members of the crew have been seen. The heap holds the k largest strengths of all people seen so far, so its sum is at least the sum of the best crew. So our product at this moment is at least as large as the best value. On the other side, all people in the heap have at least the pace of the newest person. So each product is at most the real value of an allowed crew. Together, the largest product is exactly the best value.
ways:
  - name: Try all crews
    time: O(2ⁿ × n)
    note: For about 15 people. Good for testing.
  - name: Sort again for each slowest rower
    time: O(n² × log(n))
    note: For each person, sort all people with at least the same pace by strength. Easy to get right, but slow.
  - name: One sorted pass with a heap
    time: O(n × log(n))
    note: The k strongest people are kept up to date with one step of a heap.
tips:
  - If a formula has two parts, sort by one part and let a data structure handle the other one.
  - To keep the k largest numbers, use a heap with the smallest one on top. That is the one that has to leave.
  - Keep the sum next to the heap, and change it with each step. Never add up the heap again.
twists:
  - change: The crew can have at most k people.
    then: Compute the product at each step, also while there are fewer than k people.
  - change: The value is the sum of strengths plus k times the smallest pace.
    then: The same order and the same heap work. Only the formula changes.
  - change: The largest pace counts and a small value is wanted.
    then: Turn everything around. Sort from slow to fast, and keep the k smallest strengths.
practice:
  name: Maximum Subsequence Score
  url: https://leetcode.com/problems/maximum-subsequence-score/
bug:
  hints:
    - In the samples, no crew with fewer than k people has a higher value.
    - Try k = 2 with two people. One has strength 5 and pace 9, the other one has strength 5 and pace 1. Which crew is possible, and what does the broken code print?
  broken: 'if (crew.size > 0) best = Math.max(best, strength * pace)'
  fixed: 'if (crew.size === k) best = Math.max(best, strength * pace)'
  why: Exactly k people must row. The broken line also counts the crews that are not full yet.
---
There are `n` rowers, and exactly `k` of them will sit in the boat. Each rower has a strength and a pace. The strengths of the crew add up, but everybody has to follow the slowest one. So the value of a crew is the sum of all its strengths, multiplied by the smallest pace in the crew.

What is the highest value of a crew with exactly `k` rowers?

## Input

The first line has `n` and `k`. Each of the next `n` lines has the strength and the pace of one rower.

## Output

Print the highest possible value.

## Limits

- `1 ≤ k ≤ n ≤ 200,000`
- each strength and each pace is from `0` to `100,000`
