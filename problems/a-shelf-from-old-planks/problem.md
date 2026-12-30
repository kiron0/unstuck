---
title: A shelf from old planks
level: medium
topic: backtracking
added: 2026-12-30T09:20:00+06:00
summary: Put old planks end to end so that they have exactly the right length. List every choice once, even with equal planks.
time: 1
memory: 256
samples: 2
notes:
  - There are two choices, the planks 2, 3 and 4 or the planks 4 and 5. The first list comes first, because 2 is smaller than 4.
  - All planks together only have a length of 5.
hints:
  - Take the planks one after another. For each one, you can use it or leave it. When can you stop early, because no choice can work any more?
  - Sort the planks from short to long. If one is too long for the rest of the shelf, all later ones are too long as well. But what happens with two planks of the same length?
  - They lead to the same lists twice. At each step, choose which length comes next, and not which plank. So if a plank has the same length as the one before it, and this one was just tried at the same step, skip it.
quiz:
  options: [heaps, union-find, geometry]
  tell: >-
    You need every single choice and not only their number. So you have to walk through all of them, and the art is to leave dead ends early.
thinking:
  limits: >-
    There are up to 40 planks, so there are a trillion ways to choose some of them. But the shelf is at most 40 long, and only a few thousand lists fit.
  slow: >-
    Go through all choices of planks, keep those with the right length, sort them, and remove the ones that appear twice.
  pattern: >-
    Build each list step by step, always with planks that are not shorter than the last one. As soon as the rest of the shelf is too short, go back.
  build: >-
    Sort the planks. Write a function that knows the list so far, the next plank that may be used and the length that is still missing. If nothing is missing, save the list. If not, try each later plank as the next one. Stop when it is too long. Skip it if the plank just before it has the same length and was also open at this step. After each try, take the plank out again.
  corners: >-
    Two equal planks can be in the same list, so do not skip all equal planks. Skip only those that would be tried at the same step. The lists come out in the right order by themselves, because the planks are sorted. If no choice fits, print "none".
complexity:
  time: O(2^n)
  space: O(n)
  why: In the worst case, half of all choices could be visited. Because the shelf is short and lists are cut early, only a few thousand steps are really needed.
method:
  name: Try, go on, take back
  spot:
    - All solutions must be listed
    - A solution is built from small steps
    - You can see early that a start cannot work
  steps:
    - Sort the items.
    - Choose the next item from those that are still open.
    - Skip a choice that equals one that was just tried.
    - Go deeper, and then take the item back.
  why: >-
    Each list of lengths can be written in exactly one way from short to long. The search builds lists only in this order. At each step, it tries each length that is still there once, because the first plank of a length is taken and the equal ones after it are skipped. If a list needs two planks of a length, the second one is taken one step deeper, where it is the first open one. So each list of lengths is built exactly once. And a start that is cut can really not work, because all later planks are at least as long as the one that does not fit.
ways:
  - name: All choices and a set
    time: O(2^n × n)
    note: Good for up to about 18 planks.
  - name: Skip equal planks at the same step
    time: O(2^n)
    note: No list is built twice, so nothing must be removed later.
  - name: One step for each length
    time: O(2^n)
    note: Count the planks of each length. For each length, decide how many of them you use. Then equal planks are no problem at all.
tips:
  - Draw the first two levels of the search as a tree. The place where equal branches start is the place where you must skip.
  - Always undo exactly what you did before going deeper, and nothing else.
  - If only the number of lists is asked, do not list them. A table over the lengths is much faster.
twists:
  - change: You can buy as many planks of each length as you like.
    then: Keep each length once. When you go deeper, start again with the same length and not with the next one.
  - change: The shelf needs exactly three planks.
    then: Pass on how many planks are missing as well, and stop when there are none left.
  - change: You want the list with the fewest planks.
    then: Remember the best list so far, and cut each list that is already as long.
practice:
  name: Combination Sum II
  url: https://leetcode.com/problems/combination-sum-ii/
bug:
  hints:
    - In the samples, no list needs two planks of the same length.
    - The planks are 2, 2 and 3, and the shelf is 4 long. Which list do you expect?
  broken: 'if (i > 0 && planks[i] === planks[i - 1]) continue'
  fixed: 'if (i > from && planks[i] === planks[i - 1]) continue'
  why: The broken line skips every plank that equals the one before it, also when that one is already in the list. So no list can have two equal planks.
---
You want to build a shelf that is exactly `s` long. In the shed, there are `n` old planks. You do not want to cut them, so you put some of them end to end until they have exactly the right length.

Planks with the same length look the same to you. So two choices are only different if some length is used a different number of times.

Which choices are there?

## Input

The first line has `n` and `s`. The second line has the lengths of the planks.

## Output

Print each choice on its own line, with its lengths from short to long. If two choices differ, the one with the smaller number at the first place where they differ comes first. If there is no choice, print `none`.

## Limits

- `1 ≤ n ≤ 40`
- `1 ≤ s ≤ 40`
- each plank is from `1` to `40` long
