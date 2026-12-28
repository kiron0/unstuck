---
title: Mountain notes
level: hard
topic: union-find
added: 2026-12-29T05:19:00+06:00
summary: Hikers note how much higher one hut is than another. Find the wrong notes, and answer questions in between.
time: 2
memory: 256
samples: 2
notes:
  - Hut 2 is 50 metres higher than hut 1, and hut 3 is 20 metres lower than hut 2. So hut 3 is 30 metres higher than hut 1. A note that says 40 is wrong.
  - Nothing connects hut 1 with hut 4. The other question goes from the higher hut to the lower one. The last note repeats the first one, so it is accepted.
hints:
  - Draw a line for each accepted note. When can you answer a question about two huts?
  - You can answer it when they are in the same group. Union-find tells you this. What could each hut store besides its parent, so that you also get the difference?
  - Store how much higher the hut is than its parent. On the way up to the root, add these numbers. The difference between two huts in a group is then the difference of their two sums. When two groups are joined, one root gets a parent, and you have to work out its number.
quiz:
  options: [greedy, prefix-sums, stacks]
  tell: >-
    Groups grow together over time, and you must know at once whether two items belong to the same group. This is union-find, with one extra number on each link.
thinking:
  limits: >-
    200,000 huts and 200,000 events, and each one needs an answer before the next. A search through all notes for each question could take 40 billion steps.
  slow: >-
    Keep all notes as lines between huts. For each event, walk through the lines from one hut and add up the differences until you find the other.
  pattern: >-
    Inside a group, all differences are fixed. So it is enough to know each hut's height compared with one common hut, the root. And when two groups meet, only one new fact is needed, how the two roots compare. Everything else in both groups stays true.
  build: >-
    Each hut stores its parent and how much higher it is than this parent. A function walks up and returns the root and the sum on the way. For a note, get both sums. If the roots are equal, compare the note with the difference of the sums. If not, put the smaller group below the larger one, and compute the number for this new link from the note and both sums.
  corners: >-
    When the first group is the smaller one, the link goes the other way, so the sign of the number changes. A note about a hut and itself is right only if the difference is zero. Wrong notes change nothing. The sums can reach 2 × 10^14, which needs 64 bits in C++.
complexity:
  time: O((n + q) log n)
  space: O(n)
  why: Each time a hut gets one step further from its root, its group at least doubles. So no way is longer than 17 steps.
method:
  name: Union-find with differences
  spot:
    - Facts say how two things differ, and they come one by one
    - You must find the first fact that does not fit the earlier ones
    - Questions ask about the difference of any two things
  steps:
    - Store the difference to the parent for each item.
    - Add the differences up to the root.
    - If both items have the same root, compare or answer.
    - If not, join the groups, and give the new link the number that makes the fact true.
  why: >-
    If the roots are `r` and `s`, and the two huts are `x` above `r` and `y` above `s`, then a note with difference `d` says that `s + y` is `r + x + d`. So `s` is `d + x - y` above `r`, and there is no other choice. Differences inside a group do not depend on the new link. So all old facts stay true, and the new one is true as well.
ways:
  - name: Search through the notes for each event
    time: O(q × n)
    note: Up to about 5,000 huts and events.
  - name: Repaint the smaller group
    time: O(n log n + q)
    note: Each hut stores its height and its group. When groups meet, all huts of the smaller one get new numbers.
  - name: Union-find with a number on each link
    time: O((n + q) log n)
    note: Short, and with path shortening it gets even faster.
tips:
  - Write down in words what a stored number means, like "how much higher than the parent". Then derive each sign from that.
  - Joining by size alone is fast enough, and no number ever has to change later.
  - Test the case in which the first group is the smaller one.
twists:
  - change: Notes only say whether two huts are at the same height or not, and there are only two heights
    then: Use differences modulo 2. This finds out whether a graph can be coloured with two colours.
  - change: The notes are factors, like "three times as high"
    then: Multiply on the way up in place of adding, and divide for the answer.
  - change: Notes can also be taken back
    then: Do not shorten paths. Store each join on a stack, and undo the last one.
practice:
  name: Good Set Query
  url: https://atcoder.jp/contests/abc328/tasks/abc328_f
bug:
  hints:
    - In the samples, the first hut of a note is never in the smaller group.
    - A number says how much higher a hut is than its parent. What if parent and child change places?
  broken: 'link(first, second, gap)'
  fixed: 'link(first, second, -gap)'
  why: The gap says how much higher the second root is than the first one. If the first root goes below the second one, the number must say how much higher the first one is, and that is the opposite.
---
There are `n` huts in the mountains, and nobody knows how high they are. But hikers leave notes. Each note says how many metres one hut is higher than another one.

There are `q` events, one after another. An event is either a new note or a question.

- `+ a b d` is a note. It says that hut `b` is `d` metres higher than hut `a`. If `d` is negative, hut `b` is lower. If this cannot be true because of the notes that you have accepted before, the note is wrong, and you throw it away. All other notes are accepted.
- `? a b` is a question. How many metres is hut `b` higher than hut `a`, going by all accepted notes?

## Input

The first line has `n` and `q`. Each of the next `q` lines is one event.

## Output

For each wrong note, print `wrong`. For each question, print the difference, or `unknown` if the accepted notes do not tell you. Print nothing for accepted notes.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ q ≤ 200,000`
- `-1,000,000,000 ≤ d ≤ 1,000,000,000`
- `a` and `b` can be the same hut
- There is at least one question
