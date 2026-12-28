---
title: Lonely socks
level: hard
topic: fenwick-trees
added: 2026-12-28T21:41:00+06:00
summary: Socks hang on a long line. For many parts of it, count the colours that appear exactly once.
time: 2
memory: 256
samples: 2
notes:
  - In 4 7 4 only 7 is alone. In 7 4 9 all three are. In the whole line, 7 and 9 are alone.
  - In the whole line every sock has a partner. In 5 8 both are alone, and so is any single sock.
hints:
  - The questions are all known from the beginning. Is there an order that makes them easier than the given one?
  - Fix the right end of the part. For one colour, which left ends make it lonely? Look at its last two socks before the right end.
  - Mark the last sock of each colour with `+1` and the one before it with `-1`. The sum of all marks from the left end on is the answer. Move the right end step by step, and use a Fenwick tree for the sums.
quiz:
  options: [segment-trees, prefix-sums, hashing]
  tell: >-
    Many questions about ranges, and all of them are known in advance. Sort them by the right end, change a few marks at each step, and ask for sums in between. Changing single values and asking for sums is the job of a Fenwick tree.
thinking:
  limits: >-
    100,000 socks and 100,000 questions. Counting each part from scratch takes up to 10 billion steps. You can afford about `log n` for each sock and each question.
  slow: >-
    For each question, go through the part and count the colours. Two questions about nearly the same part do nearly the same work, but neither helps the other.
  pattern: >-
    When all questions are known, answer them in the order that suits you. With a fixed right end, each colour depends only on its last two socks. It is lonely when the left end lies after the second last one, but not after the last one.
  build: >-
    Move the right end from sock to sock. The new sock gets `+1`. The one that was last before turns from `+1` to `-1`, and the one before that goes back to `0`. Then answer all questions with this right end as the sum of the marks from the left end to here.
  corners: >-
    A colour with three or more socks in the part must add up to `0`, so the older mark has to be removed. The answers must be printed in the order of the questions, not in the order in which you found them.
complexity:
  time: O((n + q) log n)
  space: O(n + q)
  why: Each sock makes at most three changes, and each question asks for two sums.
method:
  name: Sort the questions by their end
  spot:
    - Many questions about ranges, all known in advance
    - Each value counts only by its last few places
    - For a fixed right end, marks can answer every left end
  steps:
    - Group the questions by their right end.
    - Move the right end from left to right. When a new item arrives, change the marks of its last few places.
    - Answer each question with this right end as a sum of marks, with a Fenwick tree.
    - Write each answer to the place of its question.
  why: >-
    Fix the right end and one colour. Its last sock has `+1`, the one before has `-1`, and all older ones have `0`. If the left end lies after the second last sock, the sum is `1`. If it lies further left, the sum is `0`. That is exactly when this colour is lonely. All colours are added together.
ways:
  - name: Count each part again
    time: O(n × q)
    note: A few thousand questions.
  - name: Move the two ends from question to question
    time: O(n × √q)
    note: Sort the questions in blocks. It is easy to adapt, but slower.
  - name: Sort by the right end
    time: O((n + q) log n)
    note: A few tree steps for each sock and question.
tips:
  - Always store the number of a question with it. You answer in another order than you print.
  - Fenwick trees start at place `1`. At place `0`, the loop never ends.
  - 'Draw the marks for one colour on paper: `0 0 -1 +1`. It is easier to see than to explain.'
twists:
  - change: How many different colours
    then: Only the last sock of each colour gets `+1`, and all others `0`.
  - change: Colours that appear exactly twice
    then: 'Marks on the last three places: `+1` on the second last, `-1` on the third last.'
  - change: Each question depends on the last answer
    then: You cannot sort any more. Keep an old version of the tree for each right end.
practice:
  name: Distinct Values Queries
  url: https://cses.fi/problemset/task/1734
bug:
  hints:
    - No colour appears three times in the samples. What happens to its oldest mark?
    - A colour has three socks in the part. What should its marks add up to?
  broken: if (older[sock]) change(older[sock], -1)
  fixed: if (older[sock]) change(older[sock], 1)
  why: The oldest of the three socks had `-1` and has to go back to `0`. The broken line pushes it down to `-2` instead, so colours with many socks pull the answer below the truth.
---
After laundry day, `n` single socks hang on a line. Each colour has a number. You take a part of the line and look for lonely socks: a sock is lonely if no other sock **in this part** has its colour.

Answer `q` questions. Each one asks how many lonely socks a part has.

## Input

The first line has `n` and `q`. The second line has the colour of each sock, in the order of the line. Each of the next `q` lines has `a` and `b`: the part from sock `a` to sock `b`, with both ends included.

## Output

Print one line for each question, the number of lonely socks.

## Limits

- `1 ≤ n ≤ 100,000`
- `1 ≤ q ≤ 100,000`
- `1 ≤ a ≤ b ≤ n`
- Every colour is between `1` and `1,000,000,000`
