---
title: Unlock the old phone
level: medium
topic: backtracking
added: 2027-01-02T10:16:00+06:00
summary: Draw a line through dots in a 3 by 3 square, and some dots are broken. Count the patterns.
time: 1
memory: 256
samples: 2
notes:
  - There are 9 patterns with one dot. With two dots, there are 9 × 8 = 72 ways, but 16 of them would jump over an unused dot. So 9 + 56 = 65.
  - The dots form a plus. From any outer dot, you can go to the middle or to the two dots beside it.
hints:
  - A pattern grows dot by dot. What do you have to remember to know which dots can be next?
  - When does a line between two dots pass over a third one? Write down the row and the column of both dots. What do you see if there is a dot exactly in the middle?
  - Go to one possible next dot, count everything that can follow, and then take the dot back. When can you stop?
quiz:
  options: [dynamic-programming, graphs, bitmask-dp]
  tell: >-
    Each next step depends on all dots used so far, and there are only nine. So build each pattern step by step, and take the last step back.
thinking:
  limits: >-
    There are only 9 dots. Without the jump rule, there are less than 1,000,000 orders, so it is fine to build each pattern once.
  slow: >-
    Make all orders of the dots first, and check the rules at the end for each one.
  pattern: >-
    The rule can be checked at each step. So a bad beginning is never continued.
  build: >-
    Number the dots from 0 to 8, row by row. Keep a mark for each used dot. For the last dot and a possible next dot, find the dot in between. There is one only if both rows are equal or 2 apart, and the same is true for the columns. Then its number is the average of the two numbers. If this dot works and is not used yet, the step is not allowed. Count the pattern if it is long enough, and stop when it has b dots. Take back the mark before you try the next dot.
  corners: >-
    A broken dot cannot be used, but the line can pass over it. A used dot can be passed over, but not used again. A step like a knight in chess passes over no dot. If there are less than a working dots, the answer is 0.
complexity:
  time: O(9!)
  space: O(9)
  why: Each pattern is visited once, and there are less than 1,000,000 of them.
method:
  name: Build, count and take back
  spot:
    - Very few items
    - The order is important
    - A step depends on what was used before
  steps:
    - Mark the next dot as used.
    - Count what can follow.
    - Take the mark back.
    - Skip steps that break a rule.
  why: >-
    Every pattern has exactly one first dot, one second dot and so on. So the search reaches each allowed pattern exactly once, and in the order in which it is drawn. The rule for a step only depends on the dots before it. If a beginning breaks the rule, all longer patterns with this beginning break it too, so it is right to skip them together. Because each mark is taken back, every branch starts with exactly the dots of its own beginning. So nothing is counted twice, and nothing is left out.
ways:
  - name: All orders
    time: O(9 × 9!)
    note: Make each order completely, and check it at the end.
  - name: Build and take back
    time: O(9!)
    note: Stops at the first bad step.
  - name: Sets and the last dot
    time: O(2⁹ × 9²)
    note: The future only depends on the set of used dots and on the last one. So keep the count for each such pair.
tips:
  - Check each rule as early as possible, so that bad beginnings end at once.
  - For two places in a grid, the place in the middle is the average, if both sums are even.
  - Without broken dots, the four corners give the same count, and so do the four dots at the sides. This saves most of the work.
twists:
  - change: The square has 4 by 4 dots.
    then: Use sets of dots with the last dot. Now there can also be two dots between two others.
  - change: The line may never cross itself.
    then: Keep the list of lines, and test each new line against all earlier ones with turns to the left and right.
  - change: Print the longest pattern by the length of its line.
    then: Carry the length along, and keep the best one.
practice:
  name: Android Unlock Patterns
  url: https://leetcode.com/problems/android-unlock-patterns/
bug:
  hints:
    - In the samples, no broken dot is between two working ones.
    - Let the first row be a working dot, a broken one and a working one. Can the line go from the first dot to the third one?
  broken: 'if (middle >= 0 && !used[middle]) continue'
  fixed: 'if (middle >= 0 && works[middle] && !used[middle]) continue'
  why: The line can pass over a broken dot. The broken code treats it like an unused dot and forbids the step.
---
An old phone is locked with a pattern. There are 9 dots in 3 rows and 3 columns. You put a finger on one dot and draw a line from dot to dot with straight steps. The pattern is the order in which the dots are used.

These are the rules:

- No dot is used twice.
- A step can go to any other dot, also far away. But if there is a dot exactly in the middle of this step, it must have been used before.
- Some dots are broken. They cannot be used, and the line can always pass over them.

How many different patterns have at least `a` and at most `b` dots?

## Input

The first line has `a` and `b`. Then 3 lines follow with 3 characters each. `.` is a dot that works, and `#` is a broken dot.

## Output

Print the number of patterns.

## Limits

- `1 ≤ a ≤ b ≤ 9`
