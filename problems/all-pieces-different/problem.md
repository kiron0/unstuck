---
title: All pieces different
level: medium
topic: backtracking
added: 2027-01-02T03:12:00+06:00
summary: Cut a word into pieces so that no two pieces are equal. What is the largest number of pieces?
time: 1
memory: 256
samples: 2
notes:
  - The pieces can be "n", "o" and "on". With four pieces, each piece is one letter, and then "n" comes twice.
  - The pieces can be "a" and "aaa". Three pieces would need at least 1 + 2 + 3 letters.
hints:
  - The word has at most 16 letters. In how many places can you cut, and how many ways are there in all?
  - Build the cuts from left to right. Which pieces can come next, and what do you need to remember about the pieces before?
  - Keep a set of the pieces used so far. Put a piece in, go on with the rest, and take it out again. When can you stop early, because the best result cannot be beaten?
quiz:
  options: [dynamic-programming, strings, hashing]
  tell: >-
    The choice of each piece depends on all pieces before, so no small summary is enough. But the word is so short that all ways can be tried.
thinking:
  limits: >-
    There are at most 15 places between the letters, and each one is cut or not. This gives at most 32,768 ways. So it is fine to try all of them.
  slow: >-
    Go through all 32,768 ways, cut the word, and check if all pieces are different.
  pattern: >-
    A table for each beginning of the word does not work, because the same beginning can be made from different pieces. So go through the ways as a tree, and remember the pieces on the way.
  build: >-
    Write a function for the place where the next piece begins. At the end of the word, compare the number of pieces with the best one. Otherwise, try each end for the next piece. If the piece was used before, skip it and try a longer one. If not, put it into the set, call the function for its end, and take it out again. Stop at once if the pieces so far plus the letters that are left are not more than the best result.
  corners: >-
    A piece that was used before does not end the loop, because longer pieces can still be new. The whole word as one piece is always possible, so the answer is at least 1. The set must be the same as before when you come back from a call.
complexity:
  time: O(2ⁿ × n)
  space: O(n)
  why: There are at most 2 to the power of n - 1 ways to cut, and each piece is copied and stored.
method:
  name: Choose, go on, take back
  spot:
    - The input is very short
    - Each choice depends on all choices before
    - The best of all ways is asked
  steps:
    - Say what one choice is.
    - Keep the choices so far in a set.
    - Make a choice, go on, and take it back.
    - Leave branches that cannot win any more.
  why: >-
    Each way to cut the word has a first piece, a second one, and so on. The function tries every possible end for each piece, so it follows each way exactly once, as long as all pieces are different. If a piece is equal to an earlier one, no way that begins like this is allowed, so leaving it out loses nothing. Each letter that is left can give at most one more piece. So if the sum is not larger than the best result, this branch cannot improve it. All other ways are seen, so the best one is found.
ways:
  - name: All ways as numbers
    time: O(2ⁿ × n)
    note: Each bit says if there is a cut at this place. Very simple, and fast enough here.
  - name: Go through a tree with a set
    time: O(2ⁿ × n)
    note: Ways with two equal pieces are left early.
  - name: The tree with a limit
    time: O(2ⁿ × n)
    note: The check with the letters that are left cuts off most of the tree in practice.
tips:
  - If the input has at most about 20 items, think of trying all ways first.
  - After each call, the memory must look the same as before. Put in and take out should stand next to each other in the code.
  - Use the best result so far to leave branches early.
twists:
  - change: The pieces must come in a given dictionary.
    then: Then a table for each beginning of the word is enough, because earlier pieces do not matter any more.
  - change: The word has 1,000 letters, and only neighbours must be different.
    then: Keep a table with the end of the last two pieces. The set of all pieces is not needed.
  - change: The pieces must get longer and longer.
    then: All pieces are different by themselves. The best number of pieces comes from the sum 1 + 2 + 3 and so on.
practice:
  name: Split a String Into the Max Number of Unique Substrings
  url: https://leetcode.com/problems/split-a-string-into-the-max-number-of-unique-substrings/
bug:
  hints:
    - In the samples, the broken code is lucky and still finds a best way.
    - Try the word "abaa". After "a" and "b", the next piece "a" is used already. Which longer piece is possible?
  broken: 'if (used.has(piece)) break'
  fixed: 'if (used.has(piece)) continue'
  why: If a short piece is used already, a longer one can still be new. The broken line gives up too early.
---
You have a strip of paper with a word on it. You want to cut it into pieces. A cut can only go between two letters, and each piece must have at least one letter.

No two pieces may have the same text on them. All of the strip must be used, and the pieces may not be turned around.

What is the largest possible number of pieces?

## Input

The first line has the word.

## Output

Print the largest number of pieces.

## Limits

- the word has from `1` to `16` letters
- only the letters `a` to `z` are used
