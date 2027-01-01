---
title: Never more than m alike
level: easy
topic: greedy
added: 2027-01-02T02:16:00+06:00
summary: Hang up lanterns in a row with at most m of the same colour next to each other. How long can the row be?
time: 1
memory: 256
samples: 2
notes:
  - The first colour can hang at most before, between and after the two others, one lantern each time. So 3 of its 5 lanterns can be used.
  - All lanterns can be used, for example in the order 1, 1, 2, 3, 1, 2.
hints:
  - Which colour makes trouble? Can two colours make trouble at the same time?
  - Put all lanterns of the other colours in a row first. How many gaps are there for the most common colour, counting both ends?
  - Each gap holds at most m lanterns of this colour. If all of them fit, can the whole row always be arranged?
quiz:
  options: [heaps, dynamic-programming, queues]
  tell: >-
    Equal things must not come too close together. Only the most common kind can be a problem, and the others form the gaps for it.
thinking:
  limits: >-
    There are up to 200,000 colours, and each one can have 1,000,000,000 lanterns. So the row cannot be built lantern by lantern. The answer must come from the counts.
  slow: >-
    Try all rows, lantern by lantern, and remember the longest one.
  pattern: >-
    Lanterns of other colours are the only thing that can separate equal ones. So count how many separate places they give.
  build: >-
    Find the largest count and the sum of all other counts. The others make rest + 1 gaps. The most common colour can use at most m lanterns in each gap. So the answer is the rest plus the smaller one of the largest count and m × (rest + 1).
  corners: >-
    With one colour, there is just one gap, so at most m lanterns. Several colours can have the same largest count, and then everything fits. Some colours can have no lanterns. The sum and the product can be larger than usual whole numbers in some languages.
complexity:
  time: O(n)
  space: O(1)
  why: One pass finds the sum and the largest count.
method:
  name: Count the gaps for the most common kind
  spot:
    - Equal items need distance
    - Only the length of the result is asked
    - The counts are very large
  steps:
    - Find the most common kind.
    - Count the gaps that all others make.
    - Fill each gap up to its limit.
    - Everything else always fits.
  why: >-
    The row cannot be longer, because between two blocks of the most common colour there must be another lantern, and each block has at most m. Now suppose that this colour has at most m × (rest + 1) lanterns. Cut each colour into packs of at most m equal lanterns. If the other colours have too few packs to separate the packs of the most common colour, cut them into smaller packs until there are just enough. This is possible, because there are enough single lanterns. Now no colour has more packs than all others together plus one. So the packs can be put in an order where two packs of the same colour never touch. This means that all lanterns can be used. If the most common colour has more lanterns, leave out the ones that are too many, and the same argument works.
ways:
  - name: Try all rows
    time: far too much
    note: For about ten lanterns. Good for testing.
  - name: Always hang up the most common colour
    time: O(s × log(n))
    note: Use a heap, and take the second colour when the limit is reached. This also gives the row itself, but it takes a step for each of the s lanterns.
  - name: Count the gaps
    time: O(n)
    note: One formula, if only the length is asked.
tips:
  - If equal items must be separated, look at the most common kind first.
  - Ask for an upper limit, and then check if it can be reached. Often this is the whole solution.
  - For large numbers, do not build the thing. Count it.
twists:
  - change: The row is closed to a ring.
    then: The two ends are one gap now, so there are only as many gaps as other lanterns.
  - change: Between two lanterns of the same colour there must be at least d others.
    then: Think in blocks of d + 1 places. The most common colour fixes the number of blocks.
  - change: The row itself must be printed.
    then: Use a heap with the counts, and always take the most common colour that is allowed.
practice:
  name: Longest Happy String
  url: https://leetcode.com/problems/longest-happy-string/
bug:
  hints:
    - In the samples, either m is 1, or all lanterns can be used.
    - Try one colour with 10 lanterns and m = 3. How many can hang next to each other?
  broken: 'return rest + Math.min(largest, rest + 1)'
  fixed: 'return rest + Math.min(largest, m * (rest + 1))'
  why: Each gap holds m lanterns and not just one. The broken line is right only for m = 1.
---
For a street party, you have lanterns in `n` colours. You know how many lanterns there are of each colour. You want to hang them up in one long row.

The row looks boring if too many equal lanterns hang next to each other. So there may never be more than `m` lanterns of the same colour in a row. You do not have to use all lanterns.

How many lanterns can the row have at most?

## Input

The first line has `n` and `m`. The second line has `n` numbers, the lanterns of each colour.

## Output

Print the largest possible number of lanterns in the row.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ m ≤ 1,000`
- there are from `0` to `1,000,000,000` lanterns of each colour
