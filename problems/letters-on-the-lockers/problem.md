---
title: Letters on the lockers
level: easy
topic: number-theory
added: 2026-12-31T18:20:00+06:00
summary: Lockers are called a to z, then aa, ab and so on. Turn numbers into names, and names into numbers.
time: 2
memory: 256
samples: 2
notes:
  - Locker 28 comes after z, which is 26, and aa, which is 27. The name ba comes after the 26 names that start with a and have two letters. The first name with three letters is aaa, and it belongs to locker 703.
  - Even a word can be the name of a locker.
hints:
  - How many names have one letter, and how many have two? Where does the first name with two letters start?
  - It looks like writing a number with 26 digits in place of 10. But which digit is missing here?
  - There is no letter for 0, and the letters stand for 1 to 26. So take away 1 before you divide by 26. The remainder is the last letter, and the quotient is the number for the rest of the name.
quiz:
  options: [strings, hashing, tries]
  tell: >-
    The names are a way to write numbers with 26 signs. One division gives the last sign and the number that is left, just like with ordinary digits.
thinking:
  limits: >-
    There are up to 100,000 questions and the numbers go up to 1,000,000,000,000,000, so you cannot make a list of all names. But a name has at most 11 letters, so each question needs only a few steps.
  slow: >-
    Start with a and go to the next name again and again until you are there. This is fine for some thousand lockers.
  pattern: >-
    From name to number, it works like ordinary digits. Multiply by 26 and add the value of the next letter. The way back undoes this from the last letter on. The only trap is that the values go from 1 to 26 and not from 0 to 25.
  build: >-
    For a name, start with 0. For each letter, multiply by 26 and add its value from 1 to 26. For a number, repeat until it is 0. Subtract 1, take the remainder of the division by 26 as a letter from a to z, and go on with the quotient. The letters come out from the last to the first.
  corners: >-
    Multiples of 26 are the dangerous ones. Locker 26 is z and not a name with two letters, and 52 is az. Numbers go far beyond 32 bits.
complexity:
  time: O(q × log m)
  space: O(1)
  why: Each step handles one letter, and a number m has about as many letters as you can divide it by 26.
method:
  name: Digits without a zero
  spot:
    - Names are counted like a, b, up to z, aa, ab
    - Each length has all possible words
    - The numbers are too large for a list
  steps:
    - To read a name, multiply and add from 1 to 26.
    - To write a name, subtract 1 first.
    - The remainder is the last letter.
    - Go on with the quotient.
  why: >-
    Reading a name gives rest × 26 + v, where v is the value of the last letter from 1 to 26 and rest is the number of the name without this letter. If you subtract 1, you get rest × 26 + (v - 1), and v - 1 is between 0 and 25. So it is an ordinary remainder, and the quotient is exactly rest. That is why the subtraction makes the way back unique. The order is right too. A longer name has a larger number, and for names of the same length the first different letter decides, like with digits.
ways:
  - name: Count up name by name
    time: O(m)
    note: Change the last letter, and carry over after z. Good for testing.
  - name: Find the length first
    time: O(log m)
    note: Subtract 26, then 26², and so on while you can. What is left is an ordinary number with 26 digits, from 0 to 25. This is also right, and a bit longer.
  - name: Subtract 1 and divide
    time: O(log m)
    note: The same few lines for every length.
tips:
  - When things are counted from 1, but remainders start at 0, subtract 1 before the division and not after it.
  - To test two ways that undo each other, go there and back. Every number must come back as itself.
  - Spreadsheets name their columns in exactly this way, so you can check your answers in one of them.
twists:
  - change: The letters i and o are not used because they look like digits.
    then: Use the same steps with 24 in place of 26 and a list of the allowed letters.
  - change: You want to know how many letters are needed for all names from 1 to m.
    then: Handle each length on its own. There are 26 names with one letter, 26² with two, and the rest have the last length.
  - change: The names may not have the same letter twice in a row.
    then: The first letter has 26 choices, and each later one has 25. Find the length first, and then divide by powers of 25.
practice:
  name: Excel Sheet Column Title
  url: https://leetcode.com/problems/excel-sheet-column-title/
bug:
  hints:
    - In the samples, no number and no quotient can be divided by 26.
    - What is the name of locker 26? How often does the loop run?
  broken: 'number = Math.floor(number / 26)'
  fixed: 'number = Math.floor((number - 1) / 26)'
  why: For locker 26, the letter z uses up the whole number, so nothing should be left. But 26 divided by 26 is 1, and the broken line adds a letter that is not there.
---
A swimming pool has a very long row of lockers. They do not have numbers on them, but letters.

The first 26 lockers are called `a` to `z`. Then come `aa`, `ab`, and so on up to `az`, then `ba`, and after `zz` comes `aaa`. It always goes on like this.

The people at the desk only know the numbers of the lockers, counted from `1`. The guests only know the names. Help them to understand each other.

## Input

The first line has `q`. Each of the next `q` lines has the number of a locker or the name of a locker.

## Output

For each number, print the name of this locker, and for each name, print its number. Print each answer on its own line.

## Limits

- `1 ≤ q ≤ 100,000`
- all numbers are from `1` to `1,000,000,000,000,000`, also the numbers of the names
- all names have only small letters from `a` to `z`
