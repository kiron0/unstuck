---
title: Smudges in the garage log
level: medium
topic: greedy
added: 2026-12-31T08:20:00+06:00
summary: A log lists cars that drive in and out of a garage. Some marks are smudged. Can the garage be empty at the end?
time: 1
memory: 256
samples: 2
notes:
  - In the first log, the smudge can be a car that drives out. In the second one, a car drives out of an empty garage. In the third one, one car stays inside.
  - In the first log, both smudges must be cars that drive out. In the second one, one car stays inside.
hints:
  - Without smudges, how would you check a log?
  - After a smudge, there are several possible numbers of cars. Could you keep all of them? What do they look like after a few marks?
  - They always form a range without gaps. So you only need the smallest and the largest possible number. Move both of them with each mark, never let the smallest one go below 0, and stop if the largest one does.
quiz:
  options: [dynamic-programming, stacks, backtracking]
  tell: >-
    There are many choices, but all of them together can be described by two numbers. So nothing has to be decided until the end.
thinking:
  limits: >-
    All logs together have up to 200,000 marks. A log with 100,000 smudges has 3 to the power of 100,000 meanings. One walk with a few numbers is enough.
  slow: >-
    Try all three meanings for each smudge. This works for about 12 smudges.
  pattern: >-
    A smudge changes the number of cars by minus 1, 0 or plus 1. So if all numbers from low to high were possible before, all numbers from low - 1 to high + 1 are possible after it, except those below 0.
  build: >-
    Start with low and high at 0. For a plus, raise both by 1. For a minus, lower both by 1. For a smudge, lower low and raise high. If high falls below 0, even the best choice does not work, so the answer is no. If low falls below 0, set it back to 0. At the end, the answer is yes if low is 0.
  corners: >-
    The order matters, because a car cannot leave before one came in. A smudge can mean nothing, so the length of a log does not have to be even. A log with only smudges is always fine.
complexity:
  time: O(n)
  space: O(1)
  why: Each mark takes a few steps, and only two numbers are stored.
method:
  name: Keep the range of all possible states
  spot:
    - Some steps have a free choice
    - The state is a single number
    - Only the end has to fit
  steps:
    - Start with the only possible state.
    - Move both ends of the range with each step.
    - Cut off impossible states.
    - Check at the end if the goal is in the range.
  why: >-
    After each mark, the range holds exactly the numbers of cars that some reading of the smudges allows. At first, this is only 0. A clear mark moves all possible numbers in the same way. A smudge gives each number and both neighbours, so the range grows by one on each side and has no gaps. Numbers below 0 are impossible, because no car can leave an empty garage, so they are cut off. If nothing is left, no reading works. At the end, the garage can be empty exactly if 0 is still in the range.
ways:
  - name: Try all meanings
    time: O(3ˢ × n)
    note: Here s is the number of smudges. Good for testing.
  - name: Table with all possible numbers of cars
    time: O(n²)
    note: Mark for each place which numbers are possible. Clear, and enough for a few thousand marks.
  - name: Two walks
    time: O(n)
    note: From the left, read each smudge as in, and check that the number never falls below 0. From the right, do the same with out.
  - name: Range of possible numbers
    time: O(n)
    note: One walk, two numbers.
tips:
  - Before you try choices, ask what set of states they can lead to. Often it is a range or another simple shape.
  - Cutting low at 0 means that you read an earlier smudge in a different way. You never have to say which one.
  - If a table has only ones between two places in each row, store these two places and not the table.
twists:
  - change: Print one possible reading.
    then: Go back from the end. Start with 0 cars, and for each smudge, choose a meaning that stays inside the range that you stored for this place.
  - change: There are cars and lorries, and they must leave in reverse order.
    then: One number is not enough now. Use a table over all stretches of the log.
  - change: A smudge must be in or out, never nothing.
    then: Then the possible numbers go in steps of 2. Cut low at 0 or 1, so that it stays even or odd as it should.
practice:
  name: Valid Parenthesis String
  url: https://leetcode.com/problems/valid-parenthesis-string/
bug:
  hints:
    - In the samples, the smallest possible number never has to be cut off.
    - Read the log with the two marks ? and +. Can the garage be empty at the end?
  broken: 'low = low - 1'
  fixed: 'low = Math.max(0, low - 1)'
  why: The broken line lets the smallest number fall below 0. This would mean that a car left an empty garage. Later cars then fill up this debt, although they are really still inside.
---
A small garage writes a log each day. A `+` means that a car drives in, and a `-` means that a car drives out. The garage is empty in the morning, and every evening it should be empty again.

Someone spilled coffee over the logs. Now some marks are smudged and look like `?`. Such a smudge could be a `+`, a `-` or only a drop of coffee that means nothing.

For each log, find out whether it can be right. No car can drive out while the garage is empty, and at the end, no car is left.

## Input

The first line has `t`, the number of logs. Each of the next `t` lines has one log as a word with the marks `+`, `-` and `?`.

## Output

For each log, print `yes` if there is a way to read the smudges so that the log is right. Otherwise, print `no`. Each answer goes on its own line.

## Limits

- `1 ≤ t ≤ 1,000`
- each log has at least one mark, and all logs together have at most `200,000`
