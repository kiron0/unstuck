---
title: Letters crossed out
level: medium
topic: dynamic-programming
added: 2026-12-30T04:20:00+06:00
summary: Cross out letters of a long text until only a certain word is left. In how many ways can you do this?
time: 1
memory: 256
samples: 2
notes:
  - The letter b appears once. You can keep the first a with the first or the second n, or the second a with the second n.
  - There is an s, but no e or a behind it. So you cannot do it at all.
hints:
  - Look only at the last letter of the text. What can happen to it, and what is left to do in each case?
  - Read the text from left to right. How many numbers do you need to remember to know everything about the letters so far?
  - For each beginning of the word, keep the number of ways to get exactly this beginning. A new letter can only make a beginning longer if it is the next letter there.
quiz:
  options: [two-pointers, strings, union-find]
  tell: >-
    You count choices, and different choices lead to the same small question, which is how many ways there are for a beginning of the word.
thinking:
  limits: >-
    The text has up to 10,000 letters and the word up to 500. There can be more ways than atoms in the world, so you cannot go through them one by one.
  slow: >-
    For each letter of the text, try both cases, to keep it or to cross it out, and compare what is left at the end.
  pattern: >-
    What you kept so far is always a beginning of the word. Only its length matters, not which letters of the text you used. So one number for each length is enough.
  build: >-
    Let ways[i] be the number of ways to get the first i letters of the word from the text so far. At the start, ways[0] is 1 and all others are 0. For each letter of the text, go through the word from the back to the front. If the letter equals letter i of the word, counting from 0, add ways[i] to ways[i + 1]. The answer is ways for the whole word.
  corners: >-
    Go from the back to the front, or the same letter of the text is used twice for words like "oo". ways[0] stays 1, because there is one way to keep nothing. Take the remainder after each sum. If the word is longer than the text, the answer is 0 by itself.
complexity:
  time: O(n × m)
  space: O(m)
  why: Here n is the length of the text and m that of the word. For each letter of the text, the word is read once. These are at most five million small steps.
method:
  name: Count by finished beginnings
  spot:
    - Count the ways to pick items in their order
    - The picked items must form a given pattern
    - The number of ways is asked modulo a prime
  steps:
    - Keep one count for each beginning of the pattern.
    - Set the count of the empty beginning to 1.
    - For each item, make all beginnings longer that wait for it.
    - Update from long to short, so that each item counts once.
  why: >-
    Take all ways to get the first i + 1 letters of the word from the text up to a new letter. Either the new letter is crossed out, and these ways were counted before. Or it is kept as the last one. Then it must equal the last of these letters, and the others form the first i letters in the text before it. No way belongs to both groups, and none is missing. So the new count is the sum of the two old ones. From the back to the front, ways[i] is still the old value when it is added.
ways:
  - name: Try all choices
    time: O(2^n)
    note: Good for checking with up to 15 letters.
  - name: A full table
    time: O(n × m)
    note: One row for each beginning of the text. Easy to print and to understand, but it needs much memory.
  - name: One row, from the back
    time: O(n × m)
    note: The same numbers in one short list.
  - name: Lists of places
    time: O(n + hits)
    note: Save for each letter where it is in the word. Then you only touch the places that fit.
tips:
  - Many tasks on two texts use a table over two beginnings. Say in one sentence what a cell means before you write code.
  - If each item may be used once, update from the back. If it may be used again and again, update from the front.
  - For "oo" in "ooo", the answer is 3. This tiny test shows most mistakes.
twists:
  - change: Is there any way at all?
    then: Then no table is needed. Walk through the text once and always take the next fitting letter.
  - change: How many different words can be left if you may cross out any letters?
    then: Count each new word once. Double the number for each letter, and subtract the number from before its last appearance.
  - change: What is the shortest part of the text in which the word can be left?
    then: For each beginning of the word, save the latest possible start in place of a count.
practice:
  name: Distinct Subsequences
  url: https://leetcode.com/problems/distinct-subsequences/
bug:
  hints:
    - In the samples, no letter appears twice in the word.
    - The text is "to" and the word is "too". What does the program say?
  broken: 'for (let i = 0; i < word.length; i++) {'
  fixed: 'for (let i = word.length - 1; i >= 0; i--) {'
  why: From the front to the back, a letter makes a beginning longer, and then the same letter makes the result longer once more. So one letter of the text is used for two equal letters of the word.
---
A long text is written on a wall. You have a bucket of white paint and want to paint over some of the letters. The ones that are left, read from left to right, must be exactly a certain word.

Two ways are different if there is a letter in the text that you paint over in one way and keep in the other. The word on the wall looks the same in both, but the gaps are in other places.

In how many ways can you do this?

## Input

The first line has the text. The second line has the word.

## Output

Print the number of ways modulo `1,000,000,007`.

## Limits

- the text has from `1` to `10,000` letters from `a` to `z`
- the word has from `1` to `500` letters from `a` to `z`
