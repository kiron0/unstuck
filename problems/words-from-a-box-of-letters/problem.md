---
title: Words from a box of letters
level: medium
topic: backtracking
added: 2027-01-01T22:18:00+06:00
summary: Lay words with the letters from a box. Each letter has points. Which choice of words brings the most?
time: 1
memory: 256
samples: 2
notes:
  - The word "sun" brings 3 points and "sea" brings 4 points. Both can be laid together, because the box has two "s". The word "moon" needs two "o", but the box has none.
  - The box has only one "a", so only one of the two words can be laid. The word "ab" brings 5 points.
hints:
  - Each word is either laid or not. How many different choices are there with 14 words?
  - Go through the words one by one. If you lay a word, its letters are missing for the next ones. What must happen before you try the choice without this word?
  - Keep the number of letters left in the box. Lay a word only if all its letters are there. After trying everything that follows, put its letters back into the box.
quiz:
  options: [dynamic-programming, greedy, hashing]
  tell: >-
    There are very few items, and each one is taken or left. The supply changes with each choice and has to be restored when you go back.
thinking:
  limits: >-
    There are at most 14 words, so there are at most 16,384 choices. Each word has at most 15 letters. This is a small amount of work.
  slow: >-
    Go through all choices, count the letters of all chosen words, and compare them with the box. This is fast enough too, but it counts the same letters again and again.
  pattern: >-
    The choices form a tree with two branches for each word. Many branches end early, because a letter is missing.
  build: >-
    Count the letters in the box, and compute the points of each word. Write a function for the word i and the points so far. First note the points if they are the best so far. Then try the word i if its letters are in the box. Take the letters out, go on with the next word, and put them back. After this, go on without the word i.
  corners: >-
    A word can need the same letter several times. Two words can be equal, and both can be laid if there are enough letters. Letters can have 0 points. Maybe no word can be laid at all, and then the answer is 0.
complexity:
  time: O(2ⁿ × L)
  space: O(n)
  why: Here L is the length of a word. There are at most 2ⁿ choices, and for each one, letters are taken and put back.
method:
  name: Take it, go on, put it back
  spot:
    - There are at most about 20 items
    - Items share a limited supply
    - The best choice is asked
  steps:
    - Write down the supply and the value of each item.
    - Try the item if the supply is enough.
    - Go on with the next item.
    - Restore the supply.
    - Go on without the item.
  why: >-
    Every allowed choice of words belongs to exactly one way through the tree, where each word is laid or left out. A branch is skipped only if the letters for a word are missing, and then no choice behind this branch is allowed. After each branch, the letters are put back, so the box is exactly as it was before. That means each branch starts with the right number of letters. So all allowed choices are seen with their right points, and the best one is noted.
ways:
  - name: All choices as numbers
    time: O(2ⁿ × n × L)
    note: Each bit of a number says if a word is laid. Short code, and fine for 14 words.
  - name: Take and put back
    time: O(2ⁿ × L)
    note: Branches without enough letters are left early.
  - name: Stop when the rest is not enough
    time: O(2ⁿ × L)
    note: If all words that are left cannot beat the best result any more, go back at once. In practice, this saves most of the work.
tips:
  - Write one small function that changes the supply by an amount. Use it with 1 and with -1. Then the two changes always fit together.
  - Note the result at every step, not only at the end. Then you need no extra case for words that are left out.
  - Compute the points of each word once at the beginning.
twists:
  - change: Each word can be laid as often as you like.
    then: After laying a word, stay at the same word and do not move on to the next one.
  - change: There are 40 words and only 5 kinds of letters with few copies.
    then: Use a table over the letters that are left. There are only few such situations.
  - change: The chosen words should be printed too.
    then: Keep a list of the words laid now, and copy it when a new best result comes up.
practice:
  name: Maximum Score Words Formed by Letters
  url: https://leetcode.com/problems/maximum-score-words-formed-by-letters/
bug:
  hints:
    - In the samples, it is good to lay the first word.
    - The first word uses an "a" but brings few points, and the second word needs the same "a". After the first try, what is left in the box in the broken code?
  broken: 'change(words[i], 0)'
  fixed: 'change(words[i], 1)'
  why: The letters must go back into the box before the choice without this word is tried. In the broken code, they stay missing, so later words cannot be laid.
---
You have a box with letter tiles and a list of `n` words. You can lay a word if you have all its letters. Each tile can be used only once, and each word from the list can be laid at most once.

Each letter is worth some points. A word brings the sum of the points of all its letters.

What is the largest number of points that you can get?

## Input

The first line has `n`. The second line has the letters in the box, written as one word. The third line has 26 numbers, the points for the letters `a` to `z`. Each of the next `n` lines has one word.

## Output

Print the largest possible number of points.

## Limits

- `1 ≤ n ≤ 14`
- the box has from `1` to `100` letters
- each word has from `1` to `15` letters
- the points are from `0` to `10`
