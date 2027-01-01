---
title: One of each letter
level: medium
topic: stacks
added: 2027-01-01T11:21:00+06:00
summary: Take letters off a long sign until each letter is there only once. Make the word that comes first in a dictionary.
time: 2
memory: 256
samples: 2
notes:
  - Without the first s and one of the e, the word is "es". The other choice is "se", and it comes later in a dictionary.
  - Only l appears twice, and both choices give the same word.
hints:
  - Go from left to right, and build the word step by step. When would you like to take back a letter that you have already put down?
  - If the new letter is smaller than the last one in your word, it should rather stand in its place. But when is it not allowed to remove the last one?
  - You can remove it only if the same letter comes again later. So save the last place of each letter first. And what do you do with a letter that is already in your word?
quiz:
  options: [greedy, two-pointers, hashing]
  tell: >-
    The result is built from left to right, and only the newest letters are ever taken back. That is a stack.
thinking:
  limits: >-
    The sign has up to 200,000 letters, and there are far too many ways to choose the letters. But the result has at most 26 letters. A solution that looks at each letter only a few times is fast enough.
  slow: >-
    Try all ways to keep letters, and throw away the results in which a letter is missing or appears twice. Then take the smallest word.
  pattern: >-
    A smaller letter should stand as far in front as possible. So a larger letter before it has to go, if this is allowed. It is allowed exactly if there is another copy of it further to the right.
  build: >-
    Save the last place of each letter. Then walk through the sign with a stack. If a letter is already in the stack, skip it. Otherwise, look at the top. While the top is larger than the new letter and appears again later, take it off. Then put the new letter on top. At the end, the stack holds the word.
  corners: >-
    Letters that are already in the stack must be skipped and must not push others out. A letter that was taken off can be put back later. If all letters are different, nothing changes.
complexity:
  time: O(n)
  space: O(1)
  why: Each letter is put on the stack at most once and taken off at most once. The stack never holds more than 26 letters.
method:
  name: Stack with a promise that it comes again
  spot:
    - Some items are kept in their order
    - The smallest result in dictionary order is asked
    - Each kind has to stay once
  steps:
    - Save the last place of each kind.
    - Skip everything that is already in the stack.
    - Take off larger items that come again later.
    - Put the new item on top.
  why: >-
    After each step, the stack is the smallest possible beginning for the letters that were read so far, if everything missing must still be found on the right. Look at a new letter that is not in the stack. If the top is larger and comes again later, a word with the new letter in its place is smaller, and the top can still be added behind it. So taking it off is always right. If the top is larger but never comes again, it must stay, and then everything below it stays in front of it as well. If a letter is already in the stack, it stands at a place where nothing better could replace it, because a smaller next letter would have pushed it out if that was possible. So the new copy is not needed.
ways:
  - name: Try all choices
    time: O(2^n)
    note: Only for very short signs.
  - name: Find the first letter again and again
    time: O(26 × n)
    note: The first letter of the result is the smallest one that still has all other letters behind it. Take it, remove its copies, and repeat with the rest.
  - name: Stack
    time: O(n)
    note: One walk.
tips:
  - For the smallest word, ask which items should leave when a smaller one arrives, and what could forbid it.
  - Save the last places first. They tell you if something comes again, without looking ahead.
  - Test a word like "banana", where a letter comes back while it is still in the stack.
twists:
  - change: The largest word is asked.
    then: Turn the comparison around. Take off smaller letters if they come again later.
  - change: Exactly k letters have to be left, and copies are allowed.
    then: The rule for taking off is different. You may take one off as long as enough letters are left on the right.
  - change: Each letter must stay exactly twice, if it has at least two copies.
    then: Keep for each letter how many copies are in the stack and how many are still to come, and take one off only if enough remain.
practice:
  name: Remove Duplicate Letters
  url: https://leetcode.com/problems/remove-duplicate-letters/
bug:
  hints:
    - In the samples, a letter never comes back while another letter is on top of it in the stack.
    - Play "banana". What is in the stack when the second a arrives?
  broken: 'if (pile.at(-1) === letter) continue'
  fixed: 'if (pile.includes(letter)) continue'
  why: The same letter can be anywhere in the stack and not only on top. The broken line then puts a second copy on the stack.
---
An old shop sign has a long row of letters. The new owner wants a short name instead. So letters are taken off the sign, until each letter that was on it is there exactly once. The other letters stay in their order and are pushed together.

There can be many possible names. The owner wants the one that comes first in a dictionary.

Which name is it?

## Input

The first line has the row of letters on the sign.

## Output

Print the name.

## Limits

- the sign has from `1` to `200,000` letters
- all letters are from `a` to `z`
