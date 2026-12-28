---
title: Folded line
level: medium
topic: linked-lists
added: 2026-12-28T23:11:00+06:00
summary: Dancers hold hands in a long line. Fold it in the middle, so that the last one stands next to the first.
time: 2
memory: 256
samples: 2
notes:
  - The line is 1, 2, 3, 4, 5. The last dancer comes in after the first, and the fourth after the second.
  - The line is 1, 3, 2, 4. After the fold, dancer 4 stands behind dancer 1, and 3 is followed by 2.
hints:
  - You can only walk forwards. Which part of the line do you need in the other direction?
  - Only the second half has to turn around. How do you find the middle without counting first?
  - Send one walker with one step and one with two steps. When the fast one is at the end, the slow one is in the middle. Turn the second half around, then take one dancer from each half in turn.
quiz:
  options: [stacks, queues, two-pointers]
  tell: >-
    Everyone knows only the next person, and the order must change without a copy of the line. Find the middle, turn a part around and join two parts: these are the three basic moves with pointers.
thinking:
  limits: >-
    200,000 dancers. Walking through the line a few times is fine. Walking to the end again for each dancer takes 20 billion steps.
  slow: >-
    For each place in the new line, walk to the current last dancer and bring them forward. You walk over the same middle part each time, only to find its end.
  pattern: >-
    The new line needs the second half backwards. A line that only leads forwards is bad at that. But you can turn all the arrows of a part around in one walk. After that, both halves are read from their first dancer on.
  build: >-
    First, find the middle with a slow and a fast walker, and cut the line there. Second, turn the second half around: for each dancer, remember the next one, point back to the one before, then go on. Third, take dancers from both halves in turn.
  corners: >-
    With an odd number, the middle dancer belongs to the first half and ends up last. Cut the halves apart, or the arrows form a circle. Before you change an arrow, save where it led. The line does not have to start with dancer 1.
complexity:
  time: O(n)
  space: O(1)
  why: Three walks along the line, and only a few numbers besides the arrows.
method:
  name: Middle, turn, zip
  spot:
    - You can only go forwards from item to item
    - Items from the end are needed next to items from the start
    - No copy is allowed, or a copy would be too large
  steps:
    - Find the end of the first half with a slow and a fast walker.
    - Cut there, so that the first half has an end of its own.
    - Turn the second half around, one arrow at a time.
    - Take one item from each half in turn until the second one is empty.
  why: >-
    When the fast walker cannot take two more steps, the slow one has made half as many, so it stands at the end of the first half. While you turn, all items behind you point backwards and all items ahead are untouched, so nothing gets lost. The second half is never longer than the first, so each of its items finds a place between two others or at the end.
ways:
  - name: Walk to the end for each place
    time: O(n²)
    note: Up to about 10,000 dancers.
  - name: Write the line into an array
    time: O(n) time, O(n) memory
    note: Two fingers from both ends. The easiest way when memory is no issue.
  - name: Middle, turn, zip
    time: O(n) time, O(1) memory
    note: Works on the arrows alone.
tips:
  - Draw three boxes and move the arrows on paper. Nearly all mistakes are a lost next item.
  - Write each of the three moves as its own loop, and test it alone.
  - Test lines with 1, 2, 3 and 4 items. They cover every special case.
twists:
  - change: Does the line read the same from both sides?
    then: Turn the second half around and compare it with the first.
  - change: Turn every group of `k` dancers around
    then: The same turning loop, but save the end of the group before, so that you can join it.
  - change: Remove the `k`-th dancer from the end
    then: Send a first walker `k` steps ahead, then move both. No middle is needed.
practice:
  name: Reorder List
  url: https://leetcode.com/problems/reorder-list/
bug:
  hints:
    - Both lines in the samples start with dancer 1. Do they have to?
    - Where does the first half begin when you zip both halves together?
  broken: let front = 1
  fixed: let front = start
  why: The broken line always begins with dancer 1. If the line starts with somebody else, everyone in front of dancer 1 is left out.
---
`n` dancers stand in a line, and each one holds the hand of the next. Every dancer only knows who comes next.

For the final figure, the line folds in the middle. The new order is: the first dancer, the last one, the second one, the second last one, and so on, until everyone has a place.

Print the new order.

## Input

The first line has `n` and `s`: the number of dancers, and the dancer who stands first. The second line has `n` numbers. Number `i` is the dancer who comes after dancer `i`, or `0` if dancer `i` is the last one.

## Output

Print the `n` dancers in their new order, on one line.

## Limits

- `1 ≤ n ≤ 200,000`
- All dancers belong to one line that starts with dancer `s`

Try to do it without a copy of the line.
