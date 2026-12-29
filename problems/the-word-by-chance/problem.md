---
title: The word by chance
level: hard
topic: fast-powers
added: 2026-12-29T22:17:00+06:00
summary: A parrot presses keys at random. In how many of all possible texts does a certain word appear?
time: 2
memory: 256
samples: 2
notes:
  - The word can stand at the beginning or at the end, and the other key can be any of the 26 letters. This makes 52 texts.
  - The text is too short for the word.
hints:
  - It is hard to count texts with the word, because it can appear several times. What is easier to count?
  - Count the texts without the word. Write such a text letter by letter. What must you know about the letters so far, to see if the next one completes the word?
  - Only how many letters at the end are the beginning of the word. So there are m states for a word with m letters. For each state, count the letters that lead to each other state. This gives a table, and n steps are the n-th power of it.
quiz:
  options: [greedy, heaps, two-pointers]
  tell: >-
    The same step is repeated a huge number of times, and it depends only on a few states. The table of one step can be raised to a power.
thinking:
  limits: >-
    With 10¹⁵ keys, you cannot even go through one text. But the word has at most 15 letters, so there are at most 15 states.
  slow: >-
    Go step by step, and keep the number of texts for each state. This is fine for up to a million keys.
  pattern: >-
    A search for one word in a text needs only a small machine with one state for each beginning of the word. If you follow all texts at the same time, each step is the same table. Many equal steps can be done by squaring.
  build: >-
    Let state s mean that the last s letters are the first s letters of the word, and that s is as large as possible. For each state and each of the 26 letters, find the new state. Leave out the step that completes the word. Count the steps between two states in a table. Raise this table to the power n by squaring. The sum of the first row is the number of texts without the word. Subtract it from 26 to the power n.
  corners: >-
    If a letter does not fit, you do not always fall back to 0. After aa, another a keeps you at 2 letters of aab. If n is smaller than m, the answer is 0, and the method finds this on its own. After the subtraction, the result can be negative, so add the modulus. In JavaScript, products of two results need BigInt.
complexity:
  time: O(m³ log n)
  space: O(m²)
  why: There are about 50 squarings, and each one multiplies two tables with m rows and m columns.
method:
  name: A small machine with fast powers
  spot:
    - Count texts with or without a certain part
    - The text is far too long for a step by step count
    - The past matters only through a few states
  steps:
    - Describe the states and the step for each letter.
    - Leave out the forbidden steps.
    - Write the number of steps between two states into a table.
    - Raise the table to the n-th power by squaring.
    - Subtract from the number of all texts, if you want the opposite.
  why: >-
    Each text leads through the states in exactly one way, because the next state depends only on the state and the letter. So the number of texts equals the number of ways through the machine. If you multiply two tables, you add up over all middle states, which joins ways with a steps and ways with b steps to ways with a + b steps. So the n-th power counts the ways with n steps. The word appears exactly when a way uses a step that you left out.
ways:
  - name: Write all texts
    time: O(26ⁿ)
    note: Only for a very short text.
  - name: Step by step
    time: O(n × m)
    note: The best choice for n up to about a million.
  - name: Fast powers of the table
    time: O(m³ log n)
    note: Needed if n is huge and the word is short.
tips:
  - Test the machine alone. For the word aab, state 2 and the letter a must give state 2 again.
  - Try one word with equal letters and one with different letters. For the same length, the numbers are different, and this surprises most people.
  - You only need the first row of the result, so you can multiply a row with the tables. That saves work.
twists:
  - change: The text must not contain any of several words.
    then: Use a trie with links for the states, and leave out all steps that complete a word.
  - change: How often does the word appear in all texts together?
    then: This is much easier. There are n - m + 1 places, and the other letters are free.
  - change: The parrot likes some keys more than others.
    then: Add up the chances of the letters in the table in place of counting them.
practice:
  name: Required Substring
  url: https://cses.fi/problemset/task/1112
bug:
  hints:
    - In the samples, a wrong letter can only be the first letter of the word again, or nothing.
    - The word is aab, and the parrot writes aaab. In which state are you after the third a?
  broken: 'if (word[state] !== letter) next = letter === word[0] ? 1 : 0'
  fixed: 'while (!(word.slice(0, state) + letter).endsWith(word.slice(0, next))) next--'
  why: The broken line falls back to at most one letter. But a longer end of the text can also be a beginning of the word, and then the machine misses a word that comes soon after.
---
A parrot sits on a keyboard with the 26 letters from `a` to `z`. It presses `n` keys, one after another, and this gives a text with `n` letters.

You are waiting for a certain word. In how many of all possible texts does it appear at least once? The letters of the word must stand directly one after another.

The number can be huge. Print it modulo `1,000,000,007`.

## Input

The first line has the word. The second line has `n`.

## Output

Print the number of texts with the word, modulo `1,000,000,007`.

## Limits

- the word has from `1` to `15` letters from `a` to `z`
- `1 ≤ n ≤ 1,000,000,000,000,000`
