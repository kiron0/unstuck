---
title: Signposts in the fog
level: medium
topic: graphs
added: 2026-12-30T14:30:00+06:00
summary: Each signpost leads to exactly one other. From each start, how many do you see before you come back to one you know?
time: 2
memory: 256
samples: 2
notes:
  - Signposts 1, 2 and 3 form a ring, so from each of them you see 3. From signpost 4 you go to 2 and then around the ring, and from signpost 5 you go to 4 first.
  - The first signpost points to itself. The second one points to the first one.
hints:
  - Follow the signs from one start and write down each place. At some point, you come to a place on your list. What do you know about the places from there on, and what about those before?
  - All places of a ring have the same answer, which is the length of the ring. A place outside of a ring has the answer of the next place plus 1.
  - Many walks end in the same places. If you stop a new walk as soon as you reach a place with a known answer, each place is only walked through once.
quiz:
  options: [heaps, dynamic-programming, matching]
  tell: >-
    Each place has exactly one way out. Such a graph always has the same shape, with rings and with paths that lead into them.
thinking:
  limits: >-
    There are up to 200,000 signposts. A separate walk from each start can take 200,000 steps each time, so the walks must share their work.
  slow: >-
    Walk from each start with a new list of seen places. For one long ring, that makes 40,000,000,000 steps.
  pattern: >-
    With one way out of each place, a walk has no choice. It runs along a path and then around a ring for ever. So there are only two kinds of places, on a ring or before one.
  build: >-
    Go through all starts. If the answer of a start is not known, walk from it and note the position of each new place in the walk. Stop at the first place that already has a position. If this place has no answer yet, the walk has just closed a new ring. The ring begins at this place, so its length is the length of the walk minus the position of the place, and all places from there on get this number. At last, go back along the walk to its start. Each place without an answer gets the answer of its next place plus 1.
  corners: >-
    A signpost can point to itself, and then its ring has length 1. The start of a walk is often not on the ring, so do not count the whole walk as the ring. There can be many rings that are not connected.
complexity:
  time: O(n)
  space: O(n)
  why: Each place becomes part of a walk only once, because later walks stop at it. Each walk is gone through once forwards and once backwards.
method:
  name: Rings and the paths into them
  spot:
    - Each thing points to exactly one next thing
    - A walk without any choice
    - An answer for each start
  steps:
    - Walk until you reach a place that you have seen.
    - If it is new in this walk, you have found a ring.
    - Give all places of the ring its length.
    - Go back along the path and count up by 1.
  why: >-
    There are only n places, so a walk without an end must come back to a place, and from then on it repeats itself. The places between two visits of the same place form a ring. If you start on a ring of length L, you see exactly its L places. If you start before it, you see your own place and then everything that a walk from the next place sees. Your own place is not among these, because nothing leads from the ring back to the path. So the answer is one more than the answer of the next place.
ways:
  - name: A new walk for each start
    time: O(n²)
    note: Fine for a few thousand places.
  - name: Walk, close the ring, go back
    time: O(n)
    note: Each place is touched only a few times.
  - name: Remove places that nobody points to
    time: O(n)
    note: What is left are the rings. Then give the removed places their answers in reverse order.
tips:
  - Write the walk with a loop and a list. A function that calls itself 200,000 times deep breaks in many languages.
  - Keep the position in the walk for each place, not only a mark. The length of the ring is then one subtraction.
  - Draw the arrows of a small example. You always see rings with trees that grow into them.
twists:
  - change: You want to know where you are after a trillion steps.
    then: Walk to the ring, and take the remaining steps modulo its length. For many questions, use doubled steps.
  - change: You may turn some signposts so that all of them form one large ring.
    then: Count the places that nobody points to and the separate rings. Each of these needs a change.
  - change: You ask for the number of steps from one place to another one.
    then: Use the depth on the path and the position on the ring, or doubled steps.
practice:
  name: Planets Cycles
  url: https://cses.fi/problemset/task/1751
bug:
  hints:
    - In the samples, the first walk starts on a ring.
    - A walk goes from 1 to 2 to 3 and back to 2. How long is the ring?
  broken: const ring = walk.length
  fixed: const ring = walk.length - position[at]
  why: The broken line counts the whole walk as the ring. That is only right if the walk started on the ring. If it started on a path before it, the places of the path must not be counted, so subtract the position of the place where the ring begins.
---
On a wide moor, there are `n` signposts with the numbers 1 to `n`. Each one has exactly one arm. It points to a signpost, which can also be the same one.

In thick fog, you always do the same. You read the arm, walk to the signpost that it names, and read again. You stop when you come to a signpost that you have already seen on this walk.

For each signpost, find out how many different signposts you see when you start there. The first one counts too.

## Input

The first line has `n`. The second line has `n` numbers. The number at place `i` is the signpost that number `i` points to.

## Output

Print one line with `n` numbers, the answers for a start at signpost 1, 2 and so on up to `n`.

## Limits

- `1 ≤ n ≤ 200,000`
