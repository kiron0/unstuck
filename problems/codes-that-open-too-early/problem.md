---
title: Codes that open too early
level: easy
topic: tries
added: 2027-01-01T14:20:00+06:00
summary: A door opens as soon as the typed digits are a valid code. Count the codes that nobody can type to the end.
time: 2
memory: 256
samples: 2
notes:
  - The code 12 opens the door while somebody types 123 or 1299. Nothing stops 45.
  - The codes 7 and 8 begin differently, so both can be typed.
hints:
  - When does the door open before a code is finished? What must be true for the first digits of this code?
  - Another code must be a beginning of it. Comparing all pairs is slow. Can you walk through the digits of one code, and see at once if you just passed a complete code?
  - Put all codes into a tree of digits, and mark the places where a code ends. Then walk along each code. If you pass a mark before the last digit, this code opens too early.
quiz:
  options: [hashing, strings, binary-search]
  tell: >-
    One word is asked to be the beginning of another one. In a tree of digits, a word lies on the way of every word that begins with it.
thinking:
  limits: >-
    There are up to 100,000 codes with at most 10 digits. All pairs are about 10,000,000,000 comparisons. But all codes together have only 1,000,000 digits, so walking along each digit twice is fast.
  slow: >-
    For each code, go through all other codes, and check if one of them is its beginning.
  pattern: >-
    Codes with the same first digits share the same way in the tree. So each beginning is a single place, and a mark at this place says if it is a complete code.
  build: >-
    Insert all codes first, and mark the last place of each one. Then walk along each code again. Look at the place after each digit except the last one. If there is a mark, count this code and go on with the next one.
  corners: >-
    Codes can begin with 0, so 01 and 1 are different. Read them as text and not as numbers. The order of the codes does not matter, so all of them must be in the tree before you check. A code does not stop itself, so its own last place is not checked.
complexity:
  time: O(s)
  space: O(s × 10)
  why: Here, s is the number of all digits. Each digit is one step when the codes are inserted, and at most one step when they are checked.
method:
  name: Mark the ends, then walk past the marks
  spot:
    - Some words can be beginnings of others
    - There are many short words
    - All of them are known from the start
  steps:
    - Insert all words into a tree.
    - Mark the place where each word ends.
    - Walk along each word again.
    - Look for a mark before its end.
  why: >-
    A place in the tree belongs to exactly one row of digits. The places on the way of a code belong to all its beginnings, from the shortest to the longest one. A place has a mark exactly if its row is a code. So a mark before the last digit means that some other code is a beginning of this one, and then the door is already open. If there is no such mark, the door stays closed until the last digit. So the check gives the right answer for every code.
ways:
  - name: All pairs
    time: O(n²)
    note: Good for testing.
  - name: Set of codes
    time: O(s × 10)
    note: Put all codes into a set, and look up each beginning of each code. Simple, and fast enough for short codes.
  - name: Sort as text
    time: O(s × log n)
    note: After sorting, a code stands right before everything that begins with it. Remember the last code that was not stopped, and compare only with it.
  - name: Tree of digits
    time: O(s)
    note: The checks are steps in the tree, and no text is copied.
tips:
  - Codes, phone numbers and postcodes are texts, not numbers. A 0 in front is important.
  - Insert everything before you ask. Otherwise, the answer depends on the order of the input.
  - Use one flat list with 10 entries for each place. This is fast and short.
twists:
  - change: New codes arrive one after another, and a code is refused if it does not fit with the earlier ones.
    then: During the insert, check two things. You must not pass a mark, and the last place must not have any way further on.
  - change: The fewest codes should be removed so that all others work.
    then: For each marked place, compare two choices. Keep this code and remove everything below, or remove this code and use the best result of the parts below.
  - change: The door looks only at the last digits that were typed.
    then: Now codes inside of other codes count as well. Use a tree with links to the longest fitting end, as in the method of Aho and Corasick.
practice:
  name: Phone List
  url: https://www.spoj.com/problems/PHONELST/
bug:
  hints:
    - In the samples, no code begins with 0.
    - The codes are 012 and 1. Does the door open while somebody types 012?
  broken: 'const codes = lines.map((line) => String(Number(line)))'
  fixed: 'const codes = lines.map((line) => line.trim())'
  why: As a number, 012 becomes 12, and then it seems to begin with 1. A code is a row of digits and has to stay a text.
---
The door of an office has a small panel with the digits `0` to `9`. Each of the `n` workers has their own code.

The panel is a bit too eager. After each digit, it compares the digits typed so far with all codes. If they are exactly one of the codes, the door opens at once, and the panel starts again from the beginning. So some workers can never type their code to the end, because the code of somebody else already opens the door.

For how many codes does this happen?

## Input

The first line has `n`. Each of the next `n` lines has one code.

## Output

Print how many codes can never be typed to the end.

## Limits

- `1 ≤ n ≤ 100,000`
- each code has from `1` to `10` digits, and it can begin with `0`
- all codes are different
