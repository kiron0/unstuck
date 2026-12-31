---
title: One letter too many
level: easy
topic: two-pointers
added: 2026-12-31T12:20:00+06:00
summary: Which words read the same from both ends, and which ones do after taking out a single letter?
time: 2
memory: 256
samples: 2
notes:
  - The word "level" is a mirror. If you take the first letter out of "banana", you get "anana". For "cloud", one letter is not enough.
  - Take one of the two letters out, and a single letter is left.
hints:
  - Put one finger on each end of the word. What can you say as long as both letters are equal?
  - Then neither of the two letters is a problem, and you can move both fingers inwards. Now, both letters are different. Which letters could be the one to take out?
  - Only one of these two. If you take out any other letter, these two still face each other. So try both, and check if the rest between the fingers is a mirror.
quiz:
  options: [strings, dynamic-programming, greedy]
  tell: >-
    You compare a row with itself from both ends. The first difference leaves only two choices, so there is no need to try all letters.
thinking:
  limits: >-
    All words together have up to 500,000 letters. Taking out each letter in turn and checking the rest takes about 250,000,000,000 steps for one long word. A few walks along the word are fine.
  slow: >-
    For each letter, build the word without it, and compare it with its reverse. This works for words with up to about 1,000 letters.
  pattern: >-
    As long as the letters at both fingers are equal, nothing has to be decided. At the first difference, one of these two letters must go. After that, no more letters can be taken out, so the rest is a plain check.
  build: >-
    Move both fingers inwards while the letters are equal. If they meet, the word is a mirror. Otherwise, check the part without the left letter, and then the part without the right letter. If one of them is a mirror, the answer is "almost". If not, it is "no".
  corners: >-
    You must try both sides, because often only one of them works. A word with one letter is a mirror. A word with two different letters is always "almost". If a word is already a mirror, the answer is "mirror", even though taking out the middle letter would leave a mirror too.
complexity:
  time: O(s)
  space: O(1)
  why: Here s is the number of letters. Each word needs one walk from both ends, and at most two more walks over the part in the middle.
method:
  name: Walk from both ends, branch once
  spot:
    - Something must read the same from both ends
    - Only one mistake is allowed
    - The first difference shows where the mistake is
  steps:
    - Compare from both ends inwards.
    - Stop at the first difference.
    - Leave out the left or the right item.
    - Check the rest without any more mistakes.
  why: >-
    Suppose that the fingers are at two different letters, and all pairs outside are equal. If the letter that you take out is somewhere else, then either both letters keep their partner and still differ, or the whole word is moved by one place on one side. In the second case, the letter came from outside. But the outer letters are all matched, so moving them by one gives the same result as taking out one of the two letters here. So these two choices cover everything, and each one is checked completely.
ways:
  - name: Try each letter
    time: O(s²)
    note: Build the word without the letter and compare it with its reverse. Good for testing.
  - name: Two fingers and one branch
    time: O(s)
    note: At most two walks over each letter, and no copies of the word.
  - name: Table over all parts
    time: O(s²)
    note: The fewest letters to take out from each part. Needed if more than a few mistakes are allowed.
tips:
  - When one mistake is allowed, walk without mistakes as far as you can. The first problem usually leaves only a few choices.
  - Write the plain check as a small function with two borders. Then you can use it for both choices.
  - Trying only one side passes many tests. Always look for a word where the other side is the right one, such as "abb" and "aab".
twists:
  - change: Up to three letters may be taken out.
    then: Branch at each difference, and count the mistakes. There are at most 8 different ends, so this is still fast.
  - change: Any number of letters may be taken out, and you want the fewest.
    then: Use a table over all parts of the word.
  - change: You may change one letter in place of taking it out.
    then: This is easier. Count the pairs that differ, and allow at most one.
practice:
  name: Valid Palindrome II
  url: https://leetcode.com/problems/valid-palindrome-ii/
bug:
  hints:
    - In the samples, it is always enough to take out the left one of two different letters.
    - Look at the word "aab". Which letter has to go?
  broken: 'return mirror(word, low + 1, high) ? "almost" : "no"'
  fixed: 'return mirror(word, low + 1, high) || mirror(word, low, high - 1) ? "almost" : "no"'
  why: The broken line tries to take out only the left letter. For many words, the right letter is the one that is too much.
---
A shop prints words on glass doors. People see them from both sides, so words that read the same from both ends are very popular. The shop calls such a word a mirror.

The shop has a list of words. Some of them are mirrors already. Others become one if you take out exactly one letter and push the rest together.

Sort out the list for the shop.

## Input

The first line has `n`, the number of words. Each of the next `n` lines has one word with small letters from `a` to `z`.

## Output

For each word, print one line. Print `mirror` if it reads the same from both ends. Print `almost` if it is not a mirror, but becomes one without one of its letters. Otherwise, print `no`.

## Limits

- `1 ≤ n ≤ 100,000`
- all words together have at most `500,000` letters
