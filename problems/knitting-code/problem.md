---
title: Knitting code
level: medium
topic: stacks
added: 2026-12-29T00:24:00+06:00
summary: A short code with nested repeats describes a scarf with trillions of stitches. Find the most common stitch.
time: 2
memory: 256
samples: 2
notes:
  - The code stands for abbabbc. There are four stitches with the letter b.
  - The inner group is aab, and it is made twice. Then a d follows, and all of this is made three times. That gives 12 times a.
hints:
  - You cannot write out the scarf. What do you need to know about a group before you repeat it?
  - Inside a group there can be another group. The inner one is finished first, and then you go on with the outer one. Which structure works like this?
  - Keep the counts of all letters for each open group on a stack. At a closing bracket, take the top counts, multiply them, and add them to the group below.
quiz:
  options: [strings, dynamic-programming, fast-powers]
  tell: >-
    Brackets inside brackets, and the last one opened is closed first. You must keep the unfinished outer groups while you work on the inner one. That is what a stack is for.
thinking:
  limits: >-
    The code has up to 100,000 characters, but a scarf can have more than 10^15 stitches. So you can read the code once, and never build the scarf.
  slow: >-
    Replace the innermost groups with their full text until no bracket is left. Even a code with 20 characters can grow to billions of letters.
  pattern: >-
    The order of the stitches does not matter for the question, only their number. To repeat a group 5 times, you multiply its counts by 5. So a group is fully described by 26 numbers. What is left is to know which group you are in.
  build: >-
    Start with one list of 26 zeros for the whole scarf. At a letter, add one to the top list. At a digit, extend the number. At an opening bracket, push the number and a new list. At a closing bracket, pop the list, multiply it by its number, and add it to the list below.
  corners: >-
    A number can have several digits. Set it back to zero after the bracket. If two letters are equally common, the earlier one in the alphabet wins. Groups can be nested very deeply, so a function that calls itself may run out of space.
complexity:
  time: O(26 × n)
  space: O(26 × d)
  why: d is the number of groups that are open at once. Each bracket touches 26 counts, and each letter only one.
method:
  name: Put the outer work aside
  spot:
    - Something is nested, with brackets or with calls
    - The inner part must be finished before the outer one
    - A finished part can be written down in a small form
  steps:
    - Decide what you need to know about a finished part.
    - At an opening sign, push an empty part.
    - Put everything you read into the top part.
    - At a closing sign, pop the part and join it with the one below.
  why: >-
    At every moment, the stack holds exactly the groups that are open, from the outside to the inside, each with the counts so far. A closing bracket always belongs to the last open group, which is on top. After it is joined, the group below has the right counts for everything up to here. At the end only the whole scarf is left.
ways:
  - name: Write it out
    time: O(length of the scarf)
    note: Only for tiny codes. Good as a test.
  - name: A function that calls itself
    time: O(26 × n)
    note: Natural to write, but deep nesting can break it.
  - name: A stack of counts
    time: O(26 × n)
    note: The same idea, safe for any depth.
  - name: One number for each letter
    time: O(n)
    note: Keep the product of all open repeats, and add it for each letter. Only for sums.
tips:
  - Ask what the question really needs. If only the counts matter, never build the text.
  - Test numbers with two digits and brackets that close at the very end.
  - In a language with small integers, use the 64 bit type for the counts.
twists:
  - change: Which stitch is number `k`?
    then: Store the length of each group. Then go from the outside in, and use the remainder to skip whole repeats.
  - change: The code also has plus, minus and times
    then: Use a second stack for the signs, or give each sign a rank.
  - change: Check only whether the brackets fit
    then: Count up and down. With one kind of bracket, no stack is needed.
practice:
  name: Decode String
  url: https://leetcode.com/problems/decode-string/
bug:
  hints:
    - All numbers in the samples have one digit. Try `12(a)`.
    - What happens to the first digit when the second one is read?
  broken: times = Number(sign)
  fixed: times = 10 * times + Number(sign)
  why: The broken line keeps only the last digit, so `12` is read as `2`.
---
A knitting pattern is written as a short code. A letter stands for one stitch. A number with brackets, like `3(ab)`, means that everything inside the brackets is made that many times. Brackets can be inside other brackets.

Find the stitch that appears most often in the finished scarf, and how often it appears. If several stitches are equally common, take the one that comes first in the alphabet.

## Input

One line with the code.

## Output

Print the letter of the stitch and its number, separated by a space.

## Limits

- The code has between `1` and `100,000` characters
- It has only letters from `a` to `z`, digits and brackets
- Every bracket has a number between `1` and `1,000` in front of it, and at least one letter inside
- No stitch appears more than `1,000,000,000,000,000` times
