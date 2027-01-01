---
title: The cave without one passage
level: hard
topic: trees
added: 2027-01-01T17:18:00+06:00
summary: One passage in a cave is blocked, and everything behind it is lost. How deep can you still go?
time: 2
memory: 256
samples: 2
notes:
  - The way 1, 2, 4 has two passages, and so has 1, 3, 5. Without hall 2, you can still get to hall 5. Without hall 5, you can still get to hall 4. So both answers are 2.
  - Halls 2, 3 and 4 are right behind the entrance. Without hall 3, the others are still there, so the answer is 1.
hints:
  - For one question, you could walk through the whole cave and leave out one part. How can many questions use the same work?
  - Number the halls in the order of a walk in depth. Where are all the halls behind a certain hall in this order?
  - They form one stretch of the order. What is left is the part before this stretch and the part after it. What can you prepare for all beginnings and all ends?
quiz:
  options: [graphs, prefix-sums, segment-trees]
  tell: >-
    A whole branch of a tree is taken away each time. In the order of a walk in depth, a branch is one stretch, so only a beginning and an end are left.
thinking:
  limits: >-
    There are up to 200,000 halls and 200,000 questions. A new walk for each question takes 40,000,000,000 steps. With prepared values, each question needs only two looks.
  slow: >-
    For each question, walk through the cave from the entrance and do not enter the blocked hall.
  pattern: >-
    The answer is the largest depth among all halls that are left. These halls are everything except one stretch of a fixed order. And the largest value of every beginning and every end of a row can be prepared in one pass each.
  build: >-
    Find the depth of every hall and the number of halls in each branch. Write the halls down in the order of a walk in depth. Then go from the front and note the largest depth up to each place. Do the same from the back. For a question, take the place of the hall and the size of its branch. Compare the largest depth before this stretch with the largest one behind it.
  corners: >-
    The entrance itself is never blocked, so the part before the stretch is never empty. The part behind it can be empty and then counts as 0. The halls are numbered in any order, so the hall before another one can have a larger number. The cave can be one long tunnel, which is too deep for recursion.
complexity:
  time: O(n + q)
  space: O(n)
  why: The walk and both passes visit each hall a few times, and each question takes two looks.
method:
  name: A branch is a stretch of the walk
  spot:
    - Whole branches of a tree are taken away or asked
    - There are many questions about the same tree
    - The largest or smallest value of the rest counts
  steps:
    - Write down the tree in the order of a walk in depth.
    - Note the place and the size of each branch.
    - Prepare the largest value of each beginning.
    - Prepare the largest value of each end.
    - Join both for each question.
  why: >-
    A walk in depth enters a hall, then visits everything behind it, and only after that goes somewhere else. So the hall and all halls behind it stand next to each other in the order, starting with the hall itself. If this branch is lost, the halls that are left are exactly those before the stretch and those after it. For each of them, the way from the entrance does not touch the lost branch, so its depth stays the same. Therefore the largest depth of the rest is the larger one of two prepared values.
ways:
  - name: One walk for each question
    time: O(n × q)
    note: Simple and right, but too slow. Good for testing.
  - name: The two deepest branches on each level
    time: O(n + q)
    note: For each level, keep the two halls with the deepest way below them. If the blocked one is the best of its level, take the second one.
  - name: Order of the walk with beginnings and ends
    time: O(n + q)
    note: Two rows of numbers, and no special cases.
tips:
  - If something is taken out of a row, think of the beginning and the end that stay. Both can be prepared.
  - The size of a branch is easy to get. Go through the order from the back and add each size to the hall before it.
  - The same order turns many questions about branches into questions about stretches of a row.
twists:
  - change: The sum of values in the rest is asked, not the largest depth.
    then: Take the sum of the whole cave minus the sum of the branch. No order is needed.
  - change: Two branches are blocked at the same time.
    then: Now a middle part is left too. Use a sparse table or a segment tree for the largest value of any stretch.
  - change: The depth of halls can change between the questions.
    then: Use a segment tree over the order of the walk, with changes of whole stretches.
practice:
  name: Height of Binary Tree After Subtree Removal Queries
  url: https://leetcode.com/problems/height-of-binary-tree-after-subtree-removal-queries/
bug:
  hints:
    - In the samples, there is another way that is at least as deep as everything behind the blocked hall.
    - The cave is one long tunnel, and the second hall is blocked. How deep can you go? Which halls does the broken code still count?
  broken: 'const behind = fromBack[place + 1]'
  fixed: 'const behind = fromBack[place + sizes[hall]]'
  why: The whole branch is lost, not only one hall. The broken line skips one place and then counts halls that nobody can reach any more.
---
A cave has `n` halls with the numbers from `1` to `n`. Hall `1` is the entrance. Every other hall has exactly one passage that leads to it from a hall nearer to the entrance.

The depth of a hall is the number of passages on the way from the entrance to it.

You get `q` questions. In each one, the passage to one hall is blocked. Then nobody can get to this hall, nor to any of the halls behind it. What is the largest depth that can still be reached? After each question, the passage is free again.

## Input

The first line has `n` and `q`. The second line has `n - 1` numbers. They say for the halls `2` to `n` from which hall the passage comes. The third line has `q` numbers, the blocked hall of each question.

## Output

Print `q` numbers on one line, the answers in order.

## Limits

- `2 ≤ n ≤ 200,000` and `1 ≤ q ≤ 200,000`
- each blocked hall is from `2` to `n`
