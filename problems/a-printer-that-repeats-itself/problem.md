---
title: A printer that repeats itself
level: medium
topic: strings
added: 2026-12-31T17:22:00+06:00
summary: A digit in the code makes the whole tape several times as long. Which letters are at some places far along the tape?
time: 2
memory: 256
samples: 2
notes:
  - The tape says taptapestaptapestaptapes. Its letters at the places 17, 7 and 10 are t, e and a.
  - The tape says nonoonnonoon, and the places 1, 5, 9 and 11 give nono.
hints:
  - You do not have to print the tape. But how long is it after each character of the code?
  - Suppose the last character of the code is a 3, and the tape had 8 letters before. Which other place has the same letter as place 17?
  - Walk back through the code. At a digit, the tape is the old one several times in a row, so take the remainder and go on with a place on the old tape. At a letter, look if it was printed exactly at your place.
quiz:
  options: [stacks, tries, two-pointers]
  tell: >-
    The text is much too long to build. Only its lengths are needed, and a walk from the end of the code brings each place back to the letter that made it.
thinking:
  limits: >-
    The places go up to 1,000,000,000,000,000, so the tape does not fit into any memory. The code has at most 100,000 characters, and there are at most 20 questions. So one walk through the code for each question is fine.
  slow: >-
    Build the tape as a text and read the letters. After about 25 digits, it has more than 30,000,000 letters even if all digits are 2.
  pattern: >-
    Each digit makes copies of what is there already. So a place in a late copy has the same letter as a place in the first one. Going back step by step, the place gets smaller until it is the letter itself.
  build: >-
    Go through the code once and note the length of the tape after each character. Stop when the largest place in the questions is reached, because the rest of the code only adds to the end. For each question, start at the end of the noted lengths. At a digit, replace the place p by the remainder of p - 1 divided by the length before the digit, and add 1. At a letter, the answer is found if the length after it is exactly p.
  corners: >-
    Places start at 1. If p is a multiple of the old length, it is the last letter of the old tape and not place 0. After a letter that is not at your place, just go on. The lengths explode, so stop before they get too large for exact numbers.
complexity:
  time: O(q × n)
  space: O(n)
  why: Each question walks back through the noted part of the code once. The lengths need one number for each character.
method:
  name: Keep the lengths, walk back
  spot:
    - A short code describes a huge text
    - Only single places of the text are asked for
    - Each step repeats or joins earlier parts
  steps:
    - Note the length after each step.
    - Stop when the wanted place is reached.
    - Go backwards and move the place into the older text.
    - Stop at the letter that made this place.
  why: >-
    While you walk back, one thing always stays true. The letter at the current place of the current tape is the letter that you are looking for. At a digit, the tape is made of copies of the tape before. If the old length is m, the places p and p - m have the same letter as long as both are on the tape. Subtracting m again and again leads to a place from 1 to m, and this is what the formula computes. At a letter, only the last place is new. If p is this place, you have the answer. If not, p was there before, so you can take the letter away. The first character of the code is a letter with the length 1, so the walk always ends with an answer.
ways:
  - name: Print the tape
    time: O(length)
    note: Fine for short tapes, and good for testing.
  - name: Go into the copies from the front
    time: O(q × n)
    note: Use recursion. Find the first character of the code after which the place exists, and ask again for the smaller place.
  - name: Walk back through the lengths
    time: O(q × n)
    note: A single loop for each question.
tips:
  - If a text is too long to build, build only its lengths. They are often enough to find your way.
  - With places that start at 1, compute the remainder of p - 1 and add 1 afterwards. With places from 0, a plain remainder is right.
  - Numbers in TypeScript are exact only up to about 9,000,000,000,000,000. Here a length is less than 1,000,000,000,000,000 before the last digit, and even nine times as much still fits.
twists:
  - change: There are 100,000 questions.
    then: A place at least halves with each digit that makes copies, so only about 50 digits matter. Between two digits, find the letter by its length at once.
  - change: The digit only repeats the part in the last brackets.
    then: Store the length of each bracket part on a stack, and walk into the right part from the front.
  - change: You want to know how often each letter is on the tape.
    then: Keep 26 counts. A letter adds 1 to its count, and a digit multiplies all of them.
practice:
  name: Decoded String at Index
  url: https://leetcode.com/problems/decoded-string-at-index/
bug:
  hints:
    - In the samples, the wanted letter is never the last one before a digit.
    - The code is ab3, and the place is 4. What is left when you divide 4 by 2?
  broken: 'place %= lengths[i - 1]'
  fixed: 'place = ((place - 1) % lengths[i - 1]) + 1'
  why: If the place is a multiple of the old length, the plain remainder is 0. But there is no place 0. It should be the last letter of the old tape.
---
An old label printer prints letters on a paper tape. It reads a code from left to right.

- If it reads a letter, it prints this letter at the end of the tape.
- If it reads a digit `d`, it copies everything on the tape until it is there `d` times in a row.

For example, the code `ab3c` gives `ab` first, then `ababab`, and then `abababc`.

The tape can get incredibly long. You only want to know which letters are at some places. The first letter of the tape is at place `1`.

## Input

The first line has the code. The second line has `q`, the number of places. The third line has `q` numbers, the places that you want to know.

## Output

Print the `q` letters as one word, in the order of the questions.

## Limits

- the code has from `1` to `100,000` characters, small letters from `a` to `z` and digits from `2` to `9`
- the code starts with a letter
- `1 ≤ q ≤ 20`
- each place is from `1` to `1,000,000,000,000,000`, and it exists on the tape
