---
title: A melody that keeps jumping
level: medium
topic: greedy
added: 2027-01-01T01:22:00+06:00
summary: Leave out notes so that the melody goes up and down in turn. How many notes can stay?
time: 2
memory: 256
samples: 2
notes:
  - The notes 3, 8, 2, 6 and 1 go up, down, up and down. The 5 and the 7 are left out.
  - The melody only goes up, so you can keep any two notes.
hints:
  - Draw the melody as a line of hills and valleys. Which notes would you never leave out?
  - Suppose that the melody goes up three times in a row. How many of these notes can you use?
  - Only the tops and the bottoms count. Walk through the notes, and keep two numbers, the longest melody that ends with a step up and the longest one that ends with a step down.
quiz:
  options: [dynamic-programming, stacks, two-pointers]
  tell: >-
    Only the direction of each step matters. A run in one direction can be shortened to its two ends without losing anything, so one walk is enough.
thinking:
  limits: >-
    There are up to 300,000 notes. If you compare each note with all notes before it, this makes 45,000,000,000 steps. You need one walk.
  slow: >-
    For each note, store the longest melody that ends there with a step up and with a step down. Look at all notes before it to compute both numbers.
  pattern: >-
    A long climb gives you only one step up, no matter how many notes it has. The best note to keep is the highest one, because from there it is easiest to go down. So the answer is the number of changes in direction, plus two.
  build: >-
    Start with up = 1 and down = 1. Compare each note with the one before. If it is higher, a melody that ended with a step down can now go up, so up = down + 1. If it is lower, down = up + 1. If it is equal, change nothing. The answer is the larger one of both numbers.
  corners: >-
    Equal notes in a row are neither up nor down, so they add nothing. If all notes are equal, only one can stay. A single note is a melody too.
complexity:
  time: O(n)
  space: O(1)
  why: Each note is compared only with the note before it.
method:
  name: Count the turns
  spot:
    - Leave out items so that the direction changes each time
    - Only higher or lower matters, not how much
    - The order of the items stays the same
  steps:
    - Keep the best length for each last direction.
    - A step up continues the best row that ended down.
    - A step down continues the best row that ended up.
    - Equal neighbours change nothing.
  why: >-
    Split the melody into runs that only go up or only go down. A melody that you keep makes at most one step in the direction of each run, because between two steps up, there must be a step down, and for this you have to enter a run that goes down. So the number of steps is at most the number of runs. On the other hand, you can keep exactly the first note and the last note of each run. These notes go up and down in turn, and they make one step for each run. So the largest number of notes is the number of runs plus one. The two numbers in the walk count just this, because up only grows when a run down was there before.
ways:
  - name: Compare all pairs
    time: O(n²)
    note: Two numbers for each note. Good for testing.
  - name: Two numbers
    time: O(n)
    note: The same idea, but only the note before is needed.
  - name: Count the changes of direction
    time: O(n)
    note: Remember the last direction, and add 1 whenever it changes. Ignore equal neighbours.
tips:
  - Draw the numbers as a line. For many tasks with up and down, you see the answer in the picture.
  - Prove an upper limit first, here one step for each run. Then show a choice that reaches it.
  - Test with equal neighbours. They are the most common reason for wrong answers here.
twists:
  - change: The melody has to start with a step up.
    then: Only count from the first run that goes up.
  - change: Each note has a value, and you want the largest total value.
    then: The runs are not enough any more. For each note, look for the best melody that ends lower or higher, with a tree over the heights.
  - change: You may not leave out notes, but you may change their pitch.
    then: Count the places where the direction does not change. For each of them, one of the notes has to be changed, and one change can repair two places.
practice:
  name: Wiggle Subsequence
  url: https://leetcode.com/problems/wiggle-subsequence/
bug:
  hints:
    - In the samples, two neighbouring notes are never equal.
    - The melody has two equal notes. How many of them can stay?
  broken: 'if (notes[i] >= notes[i - 1]) up = down + 1'
  fixed: 'if (notes[i] > notes[i - 1]) up = down + 1'
  why: A step up needs a note that is really higher. The broken line counts a repeated note as a step up.
---
A composer has written a melody with `n` notes. Each note has a pitch, and a larger number means a higher note.

But the composer finds it boring if the melody goes in the same direction twice in a row. After a step up, there must be a step down, and after a step down, there must be a step up. The first step can go in either direction. Two equal notes in a row are not allowed at all.

The composer wants to leave out some notes, but not change the order of the others. How many notes can stay at most?

## Input

The first line has `n`. The second line has `n` numbers, the pitches of the notes in order.

## Output

Print the largest number of notes that can stay.

## Limits

- `1 ≤ n ≤ 300,000`
- each pitch is from `0` to `1,000,000,000`
