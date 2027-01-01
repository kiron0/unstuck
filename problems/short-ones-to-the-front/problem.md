---
title: Short ones to the front
level: medium
topic: linked-lists
added: 2027-01-01T04:21:00+06:00
summary: Split a line of children into short ones and tall ones and join them again. Each child knows only the next one.
time: 3
memory: 256
samples: 2
notes:
  - The line is 2, 4, 1, 3 with the heights 150, 110, 120 and 140. Children 4 and 1 are shorter than 130, so the new line is 4, 1, 2, 3.
  - Both are already in the right order.
hints:
  - Walk through the line once, and build two new lines, one for the short children and one for the tall ones. What do you need to know to add a child at the end of a line?
  - Remember the last child of each new line. When you add a child, this last one gets a new child behind it. In the end, the short line needs the tall line behind it. And what about the last tall child?
  - Give each line an imaginary child at its beginning, so that you never add to an empty line. After the walk, put 0 behind the last tall child, and put the first tall child behind the last short one, in this order.
quiz:
  options: [two-pointers, stacks, queues]
  tell: >-
    The items are joined by links, and only the links may change. Two chains grow at the same time, and at the end they become one.
thinking:
  limits: >-
    There are up to 200,000 children. One walk through the line is enough. If you walked to the front again for each short child, this could be 10,000,000,000 steps.
  slow: >-
    Look for a short child that stands behind a tall one, let the two swap, and repeat until there is none.
  pattern: >-
    Nobody has to move. A chain is defined only by who comes next. So you can hang each child at the end of one of two chains, and keep the order in both of them for free.
  build: >-
    Use the numbers 0 and n + 1 as imaginary first children of the short and of the tall line. Walk through the old line. For each child, choose the line, put the child behind the last one there, and make it the new last one. Then close the tall line with 0, and join both lines.
  corners: >-
    One of the two lines can be empty. With the imaginary children, no special case is needed. The last tall child may still point to a short child from the old line. If you do not put a 0 there, the line becomes a ring. A child with exactly the height h is not shorter than h.
complexity:
  time: O(n)
  space: O(1)
  why: Each child is visited once, and apart from the links, only a few numbers are stored.
method:
  name: Two chains with imaginary heads
  spot:
    - Split a chain into groups by a rule
    - The order inside the groups must stay
    - Only the links should change
  steps:
    - Give each group an imaginary head.
    - Walk once, and hang each item behind the last one of its group.
    - Close the last group with 0.
    - Join the groups from front to back.
  why: >-
    The walk visits the children in their old order, and each one goes to the end of its line. So within each of the two lines, the old order stays. When a child is hung up, only the link of a child that was visited earlier changes. So the way ahead is never damaged, and the walk reaches everybody. After the walk, all links inside the two lines are right. Only two can be wrong, namely those of the two last children. The last tall child gets 0, and the last short child gets the first tall one. If there is no short child, the imaginary head gets this link instead, and it is the start of the answer. So this case is right too.
ways:
  - name: Swap neighbours
    time: O(n²)
    note: Swap a tall child with a short one right behind it until this is not possible any more.
  - name: Write the line down
    time: O(n)
    note: Make two lists of numbers and set all links new. It is simple, but it needs extra memory for the whole line.
  - name: Two chains
    time: O(n)
    note: One walk, and no copy of the line.
tips:
  - An imaginary head saves many special cases. You always have something to hang the next item on.
  - After each work with links, ask what the last item points to.
  - To test a chain, count the steps to its end. If there are more than n, it is a ring.
twists:
  - change: There are three groups, shorter than h, exactly h and taller.
    then: Use three chains with three imaginary heads, and join them from the back to the front.
  - change: The order inside the groups does not matter.
    then: You can put each short child in front of the whole line. This needs only one chain.
  - change: The line should be sorted by height completely.
    then: Split the chain in the middle, sort both halves in the same way, and merge them.
practice:
  name: Partition List
  url: https://leetcode.com/problems/partition-list/
bug:
  hints:
    - In the samples, no child is exactly as tall as the mark.
    - A child of height 130 stands behind a taller one, and the mark is 130. Should this child go to the front?
  broken: 'const line = heights[child] <= mark ? 0 : 1'
  fixed: 'const line = heights[child] < mark ? 0 : 1'
  why: Only children who are shorter than the mark go to the front. The broken line also takes those who are exactly as tall.
---
Before the class photo, `n` children stand in a line. Each child has a hand on the shoulder of the next one, so each one knows only who comes next.

The photographer calls out a height `h`. All children who are shorter than `h` go to the front. All others stand behind them. In both groups, the children keep the order that they had before.

Who is the first one in the new line now, and who comes after each child?

## Input

The first line has `n`, `h` and the number of the first child. The second line has `n` numbers, the heights of the children `1` to `n`. The third line has `n` numbers. Number `i` is the child who comes after child `i`, or `0` if child `i` is the last one.

## Output

Print the number of the new first child. On the second line, print who comes after each child from `1` to `n`, or `0`, in the same way as in the input.

## Limits

- `1 ≤ n ≤ 200,000`
- `h` and all heights are from `1` to `1,000,000`
- all `n` children stand in the same line
