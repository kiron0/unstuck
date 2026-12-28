---
title: Plate tower
level: medium
topic: stacks
added: 2026-12-28T21:39:00+06:00
summary: A log shows which plates were put on a tower and taken off. Find the longest part that is complete in itself.
time: 2
memory: 256
samples: 2
notes:
  - The part BRrb is complete, because red lies on top of blue and comes off first. The steps before and after it have no partner.
  - The first plate was put on before the log began, and the others never come off.
hints:
  - A plate can only come off when it lies on top. Which data structure behaves like a tower of plates?
  - Do not store the colours. Store where in the log each plate was put on. When it comes off, what do you know about the steps in between?
  - Everything after the plate that is now on top is complete. A plate that comes off without a partner is a wall, and no complete part can cross it.
quiz:
  options: [two-pointers, dynamic-programming, strings]
  tell: >-
    Things open and close in pairs, and the last one opened must close first. That is what a stack does. With positions on it, you can also read off lengths.
thinking:
  limits: >-
    200,000 steps in the log. All parts together are 20 billion. You need one pass, and every step may touch the stack only a few times.
  slow: >-
    Start at each step, follow the tower, and note when it is empty again. You follow the same inner parts again and again, once for each start before them.
  pattern: >-
    A complete part ends when a plate comes off. It begins after the last thing that is still open or broken. So for every end you need only one position, the nearest obstacle to the left. The stack has it on top.
  build: >-
    Put the position of every new plate on the stack. When a plate comes off and matches the top, remove the top. The complete part then goes from the new top to here. If it does not match, put this position on the stack as a wall.
  corners: >-
    Two complete parts next to each other make one longer part. This only works if you measure from the obstacle and not from the matching plate. Put a wall at position `-1`, before the log begins. Several parts can share the greatest length.
complexity:
  time: O(n)
  space: O(n)
  why: Every step goes onto the stack at most once.
method:
  name: Store the obstacles
  spot:
    - Things open and close in pairs
    - You need the length of a correct part
    - The last thing opened must close first
  steps:
    - Put a wall at `-1` on the stack. It stands for everything before the log.
    - Put the position of each opening on the stack.
    - When a closing fits the top, take the top off. The correct part starts right after the new top.
    - When it does not fit, put its position on the stack as a wall.
  why: >-
    The stack always holds the positions that have no partner yet, from left to right. A correct part cannot contain such a position. So the longest one that ends here starts right after the nearest one, and that is the top of the stack.
ways:
  - name: Test every part
    time: O(n³)
    note: A few hundred steps.
  - name: Follow the tower from each start
    time: O(n²)
    note: Up to about 20,000 steps.
  - name: A stack of positions
    time: O(n)
    note: One pass, and it knows all lengths.
tips:
  - Store positions, not letters. You can always look up the letter, but not the position.
  - The wall at `-1` removes the special case of an empty stack.
  - Test two pairs next to each other, a nested pair and a pair of different colours.
twists:
  - change: Only one kind of plate
    then: Two counters are enough, one pass from the left and one from the right. No stack is needed.
  - change: The fewest steps to remove so that all is correct
    then: With one colour, it is the number of positions left on the stack at the end, without the first wall.
  - change: The number of all correct parts
    then: Let `parts[i]` be those that end at `i`. It is one more than the number that ends just before the matching plate.
practice:
  name: Longest Regular Bracket Sequence
  url: https://codeforces.com/problemset/problem/5/C
bug:
  hints:
    - The complete parts in the samples are nested. What if two of them follow each other?
    - From where to where is the log complete after this plate has come off?
  broken: const length = step - open + 1
  fixed: const length = step - obstacles[obstacles.length - 1]
  why: The broken line measures from the plate that was just taken off. Complete parts directly before it belong to the same stretch, and they are left out.
---
A dishwasher writes down every step at a tower of plates. A capital letter means that a plate of this colour was put on top. The small letter means that a plate of this colour was taken off the top.

A part of the log is some steps in a row. It is **complete** if you could do just these steps with an empty table and end with an empty table again. Every plate that is taken off must lie on top at that moment. Find the longest complete part.

The log may have started in the middle of the day, and some steps may be wrong.

## Input

One line with the log. It has only letters.

## Output

Print two numbers: the length of the longest complete part, and how many parts have this length. Print `0 0` if no part is complete.

## Limits

- The log has between `1` and `200,000` steps
