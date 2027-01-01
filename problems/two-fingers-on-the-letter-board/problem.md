---
title: Two fingers on the letter board
level: hard
topic: dynamic-programming
added: 2027-01-01T22:16:00+06:00
summary: You type a word with two fingers on a board of letters. How far must the fingers move at least?
time: 2
memory: 256
samples: 2
notes:
  - Put one finger on "a" and the other one on "y" at the beginning. The first finger types "a" and then "b" with 1 step. The second one types "y" and then "z" with 1 step.
  - Each finger types one letter, and the places at the beginning are free. So no finger has to move.
hints:
  - For each letter, you only decide which finger types it. But there are far too many ways to decide. What do you need to know about the past when the next letter comes?
  - One finger is always on the letter that was typed last. So you only have to remember where the other finger is.
  - For each place of the other finger, keep the smallest distance so far. For the next letter, either the same finger moves on, or the other one comes. What is the new place of the other finger in each case?
quiz:
  options: [greedy, shortest-paths, backtracking]
  tell: >-
    There are many decisions one after the other, but only the places of the two fingers matter. One of them is known, so a small table is enough.
thinking:
  limits: >-
    The word has up to 100,000 letters, so there are 2 to the power of 100,000 ways. But the other finger has only 27 possible places, counting nowhere. So each letter needs about 27 steps.
  slow: >-
    Try both fingers for each letter, and keep the smallest total distance.
  pattern: >-
    Two ways with the same finger places after the same number of letters can go on in the same way. So only the shorter one is needed.
  build: >-
    At the start, one finger is on the first letter, and the other one is nowhere. For each next letter, make a new table. If the same finger moves from the last letter to the next one, the other finger stays, and the distance between both letters is added. If the other finger comes from its place, this distance is added, and now the finger on the last letter becomes the other one. Coming from nowhere costs nothing. The answer is the smallest value at the end.
  corners: >-
    Always taking the nearer finger is not always the best. The same letter can come twice in a row, which costs nothing. The last row of the board has only two letters. With one or two letters, the answer is 0.
complexity:
  time: O(26 × n)
  space: O(26)
  why: For each letter of the word, all places of the other finger are looked at once.
method:
  name: One finger is known, keep the other one
  spot:
    - Two helpers share the work in a fixed order
    - Moving costs something
    - One of the two places is always known
  steps:
    - Say what the last item tells you.
    - Keep a table for the place of the other helper.
    - Let the same helper go on.
    - Or let the other helper come.
    - Take the smallest value at the end.
  why: >-
    After each letter, the finger that typed it is on this letter. So the whole situation is given by the place of the other finger. For each such place, the table holds the smallest distance that leads to it. Every way to type the next letter uses one of the two fingers, and both cases are tried for each place. Since the rest of the way depends only on the situation, a longer way to the same situation can never end up better. So the table is right after each letter, and the smallest value at the end belongs to the best way.
ways:
  - name: Try both fingers for each letter
    time: O(2ⁿ)
    note: For words of about 15 letters. Good for testing.
  - name: Table with the places of both fingers
    time: O(26² × n)
    note: This works too, but most of the table is never used.
  - name: Table with one free place
    time: O(26 × n)
    note: The place of the other finger is enough.
tips:
  - Before you build a table, look for something that is already known. It makes the table smaller.
  - Use an extra place called nowhere for a helper who has not started yet.
  - A rule like "take the nearer one" looks good, but it forgets what comes later. Test it against all ways on short inputs.
twists:
  - change: There are three fingers.
    then: Keep the places of the two other fingers. The table has 27 × 27 entries.
  - change: The fingers start at given letters.
    then: Put the start into the table, and count the way to the first letter for both fingers.
  - change: You also want to know which finger types each letter.
    then: Note for each entry from where it came, and walk back from the best one at the end.
practice:
  name: Minimum Distance to Type a Word Using Two Fingers
  url: https://leetcode.com/problems/minimum-distance-to-type-a-word-using-two-fingers/
bug:
  hints:
    - In the samples, all letters are in the first half of their row.
    - In which row is the letter "f"? It is the sixth letter, so its number is 5 when you start with 0. What does the broken code compute?
  broken: 'const row = (letter: number) => Math.round(letter / WIDTH)'
  fixed: 'const row = (letter: number) => Math.floor(letter / WIDTH)'
  why: A row ends only after six letters, so the number must be rounded down. The broken line moves the second half of each row to the next one.
---
A small board has the 26 letters in rows of six. The first row is `abcdef`, the second one is `ghijkl`, then come `mnopqr` and `stuvwx`. The last row has only `yz`, below `s` and `t`.

You type a word with two fingers, letter by letter. For each letter, one of the fingers must be on it. Moving a finger from one letter to another costs the number of rows between them plus the number of columns between them. Before the first letter, you can put both fingers anywhere for free.

What is the smallest total cost?

## Input

The first line has the word.

## Output

Print the smallest total cost.

## Limits

- the word has from `1` to `100,000` letters
- only the letters `a` to `z` are used
