---
title: Letter walk
level: medium
topic: backtracking
added: 2026-12-29T07:15:00+06:00
summary: Trace a word on a board of letter tiles, from neighbour to neighbour. Count all ways, and use no tile twice.
time: 2
memory: 256
samples: 2
notes:
  - Start at the "s" in the middle of the top row. You can go left to the "e" and down to the "a", or right to the "e" and down to the "a" there.
  - There are two "n" and only one "o". For the word "noon" you would need the "o" twice.
hints:
  - Start at each tile with the first letter. Where can the next letter be?
  - From each tile, there are at most four ways to go on. Follow one of them to the end, then come back and try the next one. What do you have to remember on the way?
  - Mark a tile when you step on it. When you go back, take the mark away again, because another way may need this tile.
quiz:
  options: [greedy, union-find, prefix-sums]
  tell: >-
    The board and the word are tiny, and a choice made now limits what is possible later. So try each choice, and take it back afterwards.
thinking:
  limits: >-
    There are at most 36 tiles and 10 letters. Each step has at most three new directions, because you cannot go straight back. That gives far fewer than a million walks, so you can try them all.
  slow: >-
    List all walks with the length of the word, and compare the letters at the end. Most of these walks are wrong after the first or second letter already.
  pattern: >-
    A walk is a chain of decisions. After a wrong letter, no later decision can repair it. So check each letter at the moment you step on the tile, and turn around at once if it does not fit.
  build: >-
    Write a function that gets a tile and the place in the word. If the letter is wrong or the tile is marked, it returns 0. If it was the last letter, it returns 1. If not, it marks the tile, adds the results of the four neighbours, removes the mark, and returns the sum. Call it for every tile.
  corners: >-
    A word with one letter needs no steps, so every tile with this letter counts. Two walks over the same tiles in a different order are different ways. If you read a word like "anna" backwards, you get the same word, so each walk also counts in the other direction.
complexity:
  time: O(n × m × 3^l)
  space: O(n × m)
  why: The word has `l` letters. There are n × m tiles to start, and after the first step at most three ways to go on from each tile.
method:
  name: Try, go on, take back
  spot:
    - The input is very small
    - A solution is built step by step
    - A step can block later steps, so the order matters
  steps:
    - Check whether the next step is allowed.
    - Make it, and mark what it uses.
    - Solve the rest with the same function.
    - Take the step back before you try the next one.
  why: >-
    The function tries every allowed neighbour, so it finds every walk. Each walk is found once, since it has exactly one first tile and one next tile at each point. The marks always show exactly the tiles of the current walk, because each mark is removed when its call ends. So no tile is used twice, and none is blocked by an old walk.
ways:
  - name: Check only complete walks
    time: O(n × m × 3^l)
    note: The same bound, but in practice much slower, because wrong starts are followed to the end.
  - name: Check each letter at once
    time: O(n × m × 3^l)
    note: Most walks end after a few steps.
  - name: Also count the letters first
    time: O(n × m × 3^l)
    note: If the board has too few of some letter, the answer is 0. And if the last letter is rarer than the first one, search for the word backwards.
tips:
  - Write the line that takes the step back at the same moment as the line that makes it.
  - Put all checks at the start of the function. Then the loop over the neighbours stays simple.
  - A border of empty tiles around the board makes the check for the edge unnecessary.
twists:
  - change: Only the question whether the word is there
    then: Stop as soon as one walk is found, and return true all the way up.
  - change: A thousand words at once
    then: Put all words into a trie, and walk through the board and the trie at the same time.
  - change: Tiles can be used again
    then: Now only the last tile matters. A table with the number of ways for each tile and each letter is enough.
practice:
  name: Word Search
  url: https://leetcode.com/problems/word-search/
bug:
  hints:
    - In the samples, the two walks share only their first tile.
    - A walk has ended, and you go back. What do the marks look like now?
  broken: 'used[row][column] = ways > 0'
  fixed: 'used[row][column] = false'
  why: After a successful walk, the broken line keeps the marks. Other walks that share one of these tiles are then not counted.
---
At a fair, there is a board with letter tiles in `n` rows and `m` columns. You trace a word with your finger. You start at any tile and move to a neighbour above, below, on the left or on the right. The letters that you touch must spell the word, and you may not touch a tile twice.

In how many ways can you trace the word? Two ways are different if they do not touch the same tiles in the same order.

## Input

The first line has `n` and `m`. The second line has the word. Each of the next `n` lines has one row of the board. All letters are small letters from `a` to `z`.

## Output

Print the number of ways to trace the word.

## Limits

- `1 ≤ n, m ≤ 6`
- The word has between `1` and `10` letters
