---
title: Beads cut into mirrors
level: medium
topic: backtracking
added: 2026-12-31T03:30:00+06:00
summary: Cut a string of letter beads so that each piece reads the same from both ends. List all ways to do this.
time: 1
memory: 256
samples: 2
notes:
  - You can cut everywhere, keep only the bb together, or not cut at all.
  - The only mirror pieces are single beads, so you have to cut everywhere.
hints:
  - Think only about the first piece. How long can it be, and when is it allowed?
  - After you have cut off the first piece, a shorter string is left. What is there to do with it?
  - It is the same task again. So write a function that tries all allowed first pieces, adds one to the list, calls itself for the rest and then takes the piece away again. If nothing is left, write down the list.
quiz:
  options: [dynamic-programming, strings, two-pointers]
  tell: >-
    You have to list all solutions and not only count them. So you build them piece by piece and take back the last piece to try the next one.
thinking:
  limits: >-
    The string has at most 14 beads, so there are at most 13 places for a cut and 8,192 ways. Listing all of them is possible, but you should not follow choices that are already wrong.
  slow: >-
    Go through all choices of places for cuts, and check for each one whether all pieces are mirrors. This does more work than needed, but it is fine for such short strings.
  pattern: >-
    If the first piece is not a mirror, no choice for the rest can repair this. So you can stop at once and save everything that would follow.
  build: >-
    Write a function that gets the place where the rest begins. If this is the end, store the current pieces. Otherwise, try all ends for the next piece, from short to long. If the piece is a mirror, put it on the list, call the function for the place after it, and take the piece off the list again. Trying short pieces first gives exactly the wanted order.
  corners: >-
    A single bead is always a mirror, so there is always at least one way. If all beads are equal, every choice of cuts works. The piece must be taken off the list again after the call, or later solutions contain old pieces.
complexity:
  time: O(2ⁿ × n)
  space: O(n)
  why: There are at most 2 to the power of n - 1 ways, and each has up to n beads. Besides the output, only the current list is stored.
method:
  name: Choose a piece, go on, take it back
  spot:
    - All solutions must be listed
    - A solution is built step by step
    - A wrong step can be seen early
  steps:
    - Stop if nothing is left and store the solution.
    - Try each allowed next step.
    - Go on with the rest.
    - Take the step back.
  why: >-
    Every way to cut has exactly one first piece, and this piece must be a mirror. The rest is then a way to cut the shorter string. So by trying all allowed first pieces, and all ways for the rest after each of them, every way is found, and none is found twice. The order is right as well. All ways with a shorter first piece come first, and among those with the same first piece, the order comes from the rest.
ways:
  - name: Try all sets of cuts
    time: O(2ⁿ × n)
    note: Each number from 0 to 2ⁿ⁻¹ - 1 is a set of cuts. Good for testing.
  - name: Choose, go on, take back
    time: O(2ⁿ × n)
    note: Follows only good beginnings, so it is much faster for most strings.
  - name: With a table of all mirrors
    time: O(n² + output)
    note: First find out for all pieces whether they are mirrors, from short to long. Then each check is one look.
tips:
  - Say in words what the function promises. Here, it lists all ways for the rest from a certain place on.
  - What you add before the call, you must remove after it. Write both lines at the same time.
  - Store a copy of the current list or a finished text. The list itself changes later.
twists:
  - change: You only want the number of ways.
    then: Do not list them. Go from the end, and add up the numbers for all mirror pieces that begin at each place.
  - change: You want the fewest pieces.
    then: Store the smallest number of pieces for each place, and take the best mirror piece.
  - change: The pieces must be words from a list.
    then: Only the check changes. Keep the words in a set.
practice:
  name: Palindrome Partitioning
  url: https://leetcode.com/problems/palindrome-partitioning/
bug:
  hints:
    - In the samples, each piece whose ends are equal is really a mirror.
    - Is abca a mirror? What does the program check?
  broken: 'if (piece[0] !== piece[piece.length - 1]) continue'
  fixed: 'if (piece !== [...piece].reverse().join("")) continue'
  why: The broken line compares only the first and the last bead. The beads between them must match as well. So pieces like abca are taken although they are not mirrors.
---
A string has letter beads on it. You want to cut it into pieces. Each piece must be a mirror, which means that it reads the same from left to right and from right to left. A single bead is a mirror too.

You can cut between any two beads, as often as you like, or not at all. List all ways.

## Input

The first line has the beads as one word with small letters from `a` to `z`.

## Output

Print the number of ways on the first line. Then print each way on its own line, with a space between the pieces.

Sort the ways like this. Compare the first pieces in which two ways differ. The way with the shorter piece comes first.

## Limits

- there are from `1` to `14` beads
