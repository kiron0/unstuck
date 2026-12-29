---
title: Sweets along the street
level: hard
topic: segment-trees
added: 2026-12-30T05:20:00+06:00
summary: Each walk along the street brings 1 sweet to its first house, 2 to the next, and so on. How many are there now?
time: 2
memory: 256
samples: 2
notes:
  - After the first walk, the houses have 0, 1, 2, 3 and 0 sweets. The second walk adds 1 to house 1 and 2 to house 2. Then they have 1, 3, 2, 3 and 0.
  - The houses 2 to 4 have 2, 3 and 4 sweets.
hints:
  - The number of sweets that a walk brings to the houses 10 to 20 is easy to compute, even without visiting them. What do you need to know for it?
  - You need the number for the first of these houses and how much it grows from house to house. What happens if two walks cross the same houses? Can you still describe both together with two numbers?
  - You can. The first numbers add up, and so do the steps. So a segment tree can keep a mark with two numbers for each part of the street and pass it on only when needed.
quiz:
  options: [backtracking, games, geometry]
  tell: >-
    Changes and questions about stretches come in turn, and there are many of both. You need something that treats a whole stretch as one thing.
thinking:
  limits: >-
    There are up to 100,000 houses and 100,000 walks and questions. Touching each house on each walk takes ten billion steps.
  slow: >-
    Keep the number of sweets for each house. Walk from door to door for each walk and for each question.
  pattern: >-
    A walk adds a rising row of numbers to a stretch. Such a row is described by its first number and its step, and the sum of two such rows is again such a row.
  build: >-
    Build a segment tree in which each node knows the sum of its part. A mark on a node holds the first number and the step of what must still be passed on. To mark a node of m houses, add m times the first number and the step times m × (m - 1) / 2 to its sum. When you go deeper, the left half gets the same mark. The right half starts larger, by the step times the length of the left half.
  corners: >-
    If a walk begins before a part, the first number for the part is larger than 1. Marks must be added up and not replaced. The sums go up to about 500 trillion, so use 64-bit numbers. A walk can visit a single house.
complexity:
  time: O((n + q) × log n)
  space: O(n)
  why: Each walk and each question touches at most about four nodes on each level of the tree. There are 17 levels.
method:
  name: Marks that describe a rising row
  spot:
    - Add a rising row of numbers to a stretch
    - Ask for the sum of a stretch
    - Both come mixed, and there are many
  steps:
    - Describe a change by few numbers.
    - Check that two changes on one part make a change of the same kind.
    - Find the sum that a change adds to a part.
    - Find the changes for both halves.
  why: >-
    A mark on a node means that all houses of this part still have to get a rising row. A second walk adds another rising row. House i of the part gets a + i × d from the first one and b + i × e from the second one, so together (a + b) + i × (d + e). So one mark is always enough. The sum of a node is changed at once when the mark is set, so it is always right. The children only need to know when somebody looks at them, and then the mark is passed on before.
ways:
  - name: From door to door
    time: O(n × q)
    note: Good for checking with a few thousand houses.
  - name: Segment tree with two-number marks
    time: O((n + q) × log n)
    note: The general way. Largest values or other questions can be added later.
  - name: Three Fenwick trees
    time: O((n + q) × log n)
    note: Each walk changes three places in a list of changes of changes. The sums then follow from a formula with squares. Shorter and faster, but hard to find by yourself.
  - name: Blocks of walks
    time: O((n + q) × √q)
    note: Collect a few hundred walks, answer questions with a formula for each of them, and then rebuild the street.
tips:
  - Write one function that puts a mark on a node, and use it everywhere. Then the formulas are in one place only.
  - Test with walks that begin in the middle of a part. There, the first number for the right half is easy to get wrong.
  - Not each kind of change works like this. Two changes on the same part must always join into one short mark.
twists:
  - change: The walks bring 1, 4, 9, 16 and so on.
    then: The marks need three numbers, because squares are described by three.
  - change: All questions come after the last walk.
    then: No tree is needed. Note the changes of changes in a list, and add it up twice.
  - change: Each house also has sweets at the start.
    then: Put the numbers into the leaves when you build the tree.
practice:
  name: Polynomial Queries
  url: https://cses.fi/problemset/task/1736
bug:
  hints:
    - In the samples, no two walks leave a mark at the same place of the tree.
    - Two walks go along the whole street. Then somebody asks for house 2 only.
  broken: 'steps[node] = step'
  fixed: 'steps[node] += step'
  why: The broken line forgets the step of an earlier walk that has not been passed on yet. After the second walk, the numbers grow too slowly from house to house.
---
There are `n` houses along a street, with the numbers `1` to `n`. At the start, there are no sweets in front of the doors.

Now and then, somebody walks from house `a` to house `b` and puts down sweets. The first house gets `1` sweet, the next one `2`, then `3`, and so on. So house `b` gets `b - a + 1` sweets.

In between, the children want to know how many sweets there are in front of the houses `a` to `b` all together. Nobody eats anything until the end of the day.

## Input

The first line has `n` and `q`. Each of the next `q` lines has three numbers.

- `1 a b` is a walk from house `a` to house `b`.
- `2 a b` is a question about the houses `a` to `b`.

## Output

Print the answer to each question on its own line.

## Limits

- `1 ≤ n, q ≤ 100,000`
- `1 ≤ a ≤ b ≤ n`
- there is at least one question
