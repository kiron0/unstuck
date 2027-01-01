---
title: Every walk over the hills
level: medium
topic: backtracking
added: 2027-01-01T04:22:00+06:00
summary: List every walk with n steps up and n steps down that never goes below the valley or above height d.
time: 3
memory: 256
samples: 2
notes:
  - There are five walks. None of them gets higher than 3.
  - The first step must go up, and the second one back down.
hints:
  - Build the walk step by step. When is a step down allowed, and when is a step up allowed?
  - You may go down if you are above the valley. You may go up if you still have steps up, and if you are below the height d. Is it possible that such a start of a walk cannot be finished?
  - From each allowed point, you can always walk straight down at the end. So no work is wasted. Try the step down first and then the step up, and the walks come out in alphabetical order.
quiz:
  options: [dynamic-programming, trees, stacks]
  tell: >-
    All valid rows of steps have to be printed, not counted. So you build them one after another, and you only take steps that keep the rules.
thinking:
  limits: >-
    With n = 10, a walk has 20 steps. There are 1,048,576 rows of 20 letters, but only 16,796 of them are walks that stay above the valley. The output has at most 16,796 lines, and this is also the size of the work.
  slow: >-
    Make all rows of 2 × n letters, and test for each one if it breaks a rule.
  pattern: >-
    The rules can be checked at each step, and a bad start never becomes good again. So a wrong step should not be taken at all. What is left is a tree of choices in which every branch ends in a valid walk.
  build: >-
    Write a function that knows the walk so far, the number of steps up and the current height. If the walk has 2 × n letters, store it. Otherwise, try a step down if the height is above 0. Then try a step up if there are steps up left and the height is below d.
  corners: >-
    If d is 1, there is only one walk. If d is larger than n, the limit changes nothing. The first step is always up, and the last one is always down.
complexity:
  time: O(n × w)
  space: O(n × w)
  why: Here, w is the number of valid walks. Each one is built in 2 × n steps, and no step leads to a dead end.
method:
  name: Only take steps that can still work
  spot:
    - All solutions must be listed
    - A solution is built from small choices
    - A broken rule can be seen early
  steps:
    - Decide what you must know about the start of a solution.
    - Write down when each choice is allowed.
    - Make sure that every allowed start can be finished.
    - Try the choices in the order of the output.
  why: >-
    Every valid walk is found. All its beginnings keep the rules, so the function takes each of its steps at some time. Nothing wrong is found, because the rules are checked before each step. And at the end, the walk has n steps up, so it also has n steps down and is back in the valley. There are no dead ends either. If the current height is t, then after all steps up are used, exactly t steps down are left, and they lead to the valley. If steps up are left, but you are already at the height d, you can go down first. The order is right, because at the first place where two walks differ, the one with the step down comes first. The letter d stands before the letter u.
ways:
  - name: Test all rows
    time: O(4^n × n)
    note: Good for testing with a small n.
  - name: Join smaller walks
    time: O(n × w)
    note: Each walk is u, a smaller walk, d, and another smaller walk. This needs a list for each size, and the result has to be sorted.
  - name: Build step by step
    time: O(n × w)
    note: Short, and the order is right without sorting.
tips:
  - Check a rule before the step and not after the walk is complete.
  - If the answer should be in order, try the choices in that order. Then you do not need to sort.
  - Up and down are the same as opening and closing brackets. Many tasks with brackets are such walks.
twists:
  - change: Only the number of walks is asked, and n is up to 1,000.
    then: Do not list them. Count for each number of steps and each height how many ways lead there.
  - change: You want only the walk at place p in the list.
    then: Count how many walks begin with a step down. If p is not among them, subtract this number and go up. Repeat for each step.
  - change: The walk may also stay at the same height.
    then: Add a third choice, and remember how many steps are left. You may only go up if there is enough time to come back.
practice:
  name: Generate Parentheses
  url: https://leetcode.com/problems/generate-parentheses/
bug:
  hints:
    - In the samples, d is at least as large as n. So the upper limit never matters.
    - Take three steps up and d = 2. Is the walk uuuddd allowed?
  broken: 'if (ups < n) go(walk + "u", ups + 1, height + 1)'
  fixed: 'if (ups < n && height < top) go(walk + "u", ups + 1, height + 1)'
  why: The broken line only counts the steps up and forgets the limit for the height. So it also lists walks that climb too high.
---
You plan a walk over the hills. It starts in the valley at height `0` and ends there again. On the way, there are `n` steps up and `n` steps down. Each step changes the height by `1`.

You never walk below the valley. And because of the snow, you never go higher than `d`.

Write a walk as a row of letters, with `u` for a step up and `d` for a step down. For example, `uudd` goes up twice and then down twice.

List all walks that are possible.

## Input

The first line has `n` and `d`.

## Output

Print all walks in alphabetical order, one on each line.

## Limits

- `1 ≤ n ≤ 10`
- `1 ≤ d ≤ 10`
