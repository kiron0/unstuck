---
title: Clear the row of towers
level: hard
topic: dynamic-programming
added: 2027-01-02T03:10:00+06:00
summary: One move takes a block from each tower in a stretch, or a whole tower. How few moves clear everything?
time: 2
memory: 256
samples: 2
notes:
  - Take one block from all four towers. Then the heights are 1, 0, 1 and 0. Two more moves take away the two blocks that are left.
  - Take one block from all towers, and then one block from the two towers in the middle.
hints:
  - Suppose you never take a whole tower at once. Which stretch would you choose first, and how often?
  - The lowest tower decides how often the whole row can be used. After that, this tower is empty, and it splits the row into two parts. What are these parts?
  - Each part is the same question again, only with a higher ground. And for each part, there is a second way that always works. How many moves does it take to clear each tower on its own?
quiz:
  options: [greedy, segment-trees, stacks]
  tell: >-
    Each part of the row can be cleared in two ways, and one of them splits it into smaller parts of the same kind. The smaller number of moves counts.
thinking:
  limits: >-
    There are up to 5,000 towers, so a method with about n × n steps is fine. The heights go up to 1,000,000,000, so moves cannot be tried one by one.
  slow: >-
    Try all moves from the start, wave by wave, until the row is empty.
  pattern: >-
    A move over a stretch is only worth it if it reaches as far as possible. So the lowest tower splits the work, and both sides can be solved without each other.
  build: >-
    Write a function for a part of the row and the height of the ground. Find the lowest tower in this part. The moves over the whole part are its height minus the ground. Then solve the towers to its left and to its right, with the lowest height as the new ground. Add all of this up. Compare the sum with the number of towers in the part, because you can also clear each of them on its own. Return the smaller one.
  corners: >-
    A tower can be empty at the start. An empty part needs no moves. The comparison must be done for each part and not only for the whole row. If the heights grow from left to right, the function calls itself up to 5,000 times in depth.
complexity:
  time: O(n²)
  space: O(n)
  why: Each tower is the lowest one of exactly one part, and finding it takes at most n steps.
method:
  name: Split at the smallest value
  spot:
    - A move changes a whole stretch by one
    - The smallest value limits the stretch
    - Both sides are independent afterwards
  steps:
    - Find the smallest value of the part.
    - Use the whole part until it is 0.
    - Solve the left and the right side.
    - Compare with the simple way for the part.
  why: >-
    Look at one part of the row, and suppose that in a best solution at least one tower in it is never cleared as a whole. Call it t. The ground is the height up to which everything was taken already. Each block of t above the ground is taken by a move over a stretch. So there are at least as many such moves as the lowest tower is high above the ground. Moves over stretches can be arranged so that the first ones reach over the whole part, without needing more of them. After that, the lowest tower is empty, no stretch can go over it, and the two sides have nothing to do with each other. If there is no such tower t, each tower is cleared as a whole, and this takes one move for each of them. The function compares exactly these two cases.
ways:
  - name: Wave by wave over all rows
    time: far too much
    note: For about five low towers. Good for testing.
  - name: Split at the lowest tower
    time: O(n²)
    note: Short code, and fast enough for 5,000 towers.
  - name: Split with a fast search for the lowest tower
    time: O(n × log(n))
    note: A table or a tree for the smallest value in a range makes this work for much longer rows.
tips:
  - If a move works on a whole stretch and no value may go below 0, look at the smallest value.
  - When something splits a row into two parts that do not touch, solve them with the same function.
  - Always compare with the simplest way. Here it is one move for each tower.
twists:
  - change: Whole towers cannot be taken.
    then: Then only the stretches count. The answer is the sum of all steps up from one tower to the next one.
  - change: A move takes one block from each tower in a stretch, and towers may be empty in between.
    then: The highest tower gives the number of moves, if no whole towers are taken.
  - change: Taking a whole tower costs c moves.
    then: Compare with c times the number of towers that are not empty in this part.
practice:
  name: Clear the Multiset
  url: https://codeforces.com/problemset/problem/1400/E
bug:
  hints:
    - In the samples, no tower should be taken as a whole.
    - Try a single tower with 5 blocks. How many moves do you need, and how many does the broken code count?
  broken: 'return moves'
  fixed: 'return Math.min(last - first, moves)'
  why: For each part, clearing every tower on its own may be better. The broken line never uses this way.
---
On a table, there are `n` towers of blocks in a row. In one move, you can do one of two things:

- Choose a stretch of towers next to each other, and take one block from each of them. None of these towers may be empty before the move.
- Choose one tower, and take away all of its blocks.

What is the smallest number of moves to clear the table?

## Input

The first line has `n`. The second line has the `n` heights of the towers.

## Output

Print the smallest number of moves.

## Limits

- `1 ≤ n ≤ 5,000`
- each height is from `0` to `1,000,000,000`
