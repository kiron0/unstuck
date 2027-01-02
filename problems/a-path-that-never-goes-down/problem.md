---
title: A path that never goes down
level: hard
topic: stacks
added: 2027-01-02T20:20:00+06:00
summary: How many bricks make a part of a path rise or stay level all the way? Answer many questions.
time: 2
memory: 256
samples: 2
notes:
  - For places 1 to 5, the heights become 3, 3, 5, 5, 5. This needs 2 + 1 + 3 = 6 bricks. For places 2 to 4, only place 4 needs 1 brick.
  - The heights become 9, 9, 9, which needs 5 + 2 = 7 bricks.
hints:
  - Take one question. How high must each place be at the end? Which earlier place decides this?
  - At the end, the heights form flat parts, and each one begins at a place that is higher than everything before it in the part of the question. Where does the next flat part begin?
  - The flat parts after a place are always the same, whatever the question is. Only the last one is cut off by the end of the question. Which totals can you prepare?
quiz:
  options: [segment-trees, prefix-sums, binary-search]
  tell: >-
    For each place, the next higher place is important, and these jumps are found with a pile of waiting places.
thinking:
  limits: >-
    There are up to 200,000 places and as many questions. Walking through the part of each question could take 40,000,000,000 steps.
  slow: >-
    For each question, walk from left to right with the largest height so far, and add up what is missing.
  pattern: >-
    From each place, the jumps to the next higher place are fixed. So the questions only differ in where they begin and where they stop.
  build: >-
    For each place i, let the next higher place be the first one to the right with a larger height. If there is none, take the place behind the end. Until there, all places get the height of i. Let total(i) be the sum of all final heights from i to the end of the whole path, if the walk begins at i. It is the height of i times the length of its flat part, plus the total of the next higher place. Go through the places from right to left, and keep the chain of jumps from the present place on a stack. For a question from a to b, find the last place m on the chain of a that is not behind b. The sum of the final heights is total(a) - total(m), plus the height of m times the number of places from m to b. Take away the sum of the real heights, and you have the answer.
  corners: >-
    The place b itself can be the highest one, and then it is the last place of the chain. A question with one place needs no bricks. Equal heights do not begin a new flat part. The sums can be about 200,000,000,000,000.
complexity:
  time: O((n + q) × log(n))
  space: O(n + q)
  why: Each place goes on the stack once and leaves it at most once. Each question needs one search by halving on the stack.
method:
  name: Chains of next higher places
  spot:
    - Running largest values inside of many ranges
    - Each question begins at its own place
    - All questions are known from the beginning
  steps:
    - Find the next higher place for each one.
    - Prepare totals along the jumps.
    - Group the questions by their left end.
    - Search the last jump before the right end.
  why: >-
    The heights may only grow. So each place needs at least the largest height that stands before it in the part or at the place itself. And these heights are enough, because the largest height so far never goes down. So the final height of a place is the running largest value from a. This value changes exactly at the next higher place, then at the next higher place of that one, and so on. This is the chain of a. Up to m, all flat parts are complete, and their heights add up to total(a) - total(m), because both totals share everything from m on. From m to b, nothing is higher than m, because m is the last place of the chain in the part. On the stack, the places stand in the order of the chain, with a on top. So their numbers are sorted, and halving finds m.
ways:
  - name: Walk for each question
    time: O(n × q)
    note: Good for testing.
  - name: Stack and halving
    time: O((n + q) × log(n))
    note: Needs all questions in advance, sorted by their left end.
  - name: Jumps of doubled length
    time: O((n + q) × log(n))
    note: Store for each place the jumps over 1, 2, 4 and more steps of the chain. Then questions can come one by one.
tips:
  - Running largest values form flat parts. Think in jumps from one to the next.
  - If you go from right to left, the stack is exactly the chain of the present place.
  - Differences of totals along a chain work like running totals in a list.
twists:
  - change: The heights must go up by at least 1 from place to place.
    then: First take i away from each height, and answer the same question. The differences stay the same.
  - change: You want to know the number of different final heights.
    then: This is the number of places on the chain of a up to b, which is the distance on the stack.
  - change: You may also take bricks away.
    then: Then the best heights are no longer the running largest values. This is a different question, which uses a heap.
practice:
  name: Increasing Array Queries
  url: https://cses.fi/problemset/task/2416
bug:
  hints:
    - In the samples, the last place of a question is never the highest one.
    - Take the heights 1 and 3, and ask for both places. Which place is the last one of the chain?
  broken: 'if (chain[middle] < end) high = middle'
  fixed: 'if (chain[middle] <= end) high = middle'
  why: The right end of the question belongs to it. If it is the highest place, the broken line does not find it, and the sum of the heights is too small.
---
A path has `n` places in a row, and each place has a height. You can make a place higher with bricks, and each brick adds 1. You cannot make a place lower.

A hiker asks `q` questions. Each one is about a part of the path, from place `a` to place `b`. How many bricks are needed at least, so that this part never goes down? This means that each place in it must be at least as high as the place before it.

The questions do not depend on each other. Nothing is really built.

## Input

The first line has `n` and `q`. The second line has the `n` heights. Then `q` lines follow with `a` and `b`.

## Output

Print one line for each question with the smallest number of bricks.

## Limits

- `1 ≤ n, q ≤ 200,000`
- the heights are from `1` to `1,000,000,000`
- `1 ≤ a ≤ b ≤ n`
