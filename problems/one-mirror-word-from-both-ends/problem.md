---
title: One mirror word from both ends
level: hard
topic: strings
added: 2027-01-01T18:16:00+06:00
summary: Cut a part from the middle of a paper strip, so that the rest reads the same in both directions.
time: 2
memory: 256
samples: 2
notes:
  - Keep "abcb" from the front and "a" from the back. Together they are "abcba". With "dfe" cut out, the rest reads the same from both sides.
  - The strip is a mirror word already, so nothing has to be cut out.
hints:
  - If the first letter and the last letter are equal, can you always keep both? Go on from both ends as long as this is the case.
  - Now a middle part is left whose first and last letters are different. Can you keep letters from both of its ends?
  - From the middle part, you keep only a beginning or only an end, and it must be a mirror word itself. To find the longest mirror beginning, write the part, a separator, and the part backwards. What does the longest text mean that is at the start and at the end of this?
quiz:
  options: [two-pointers, dynamic-programming, hashing]
  tell: >-
    A beginning of a text that is a mirror word is also an end of the text written backwards. Such shared beginnings and ends are what the prefix function finds.
thinking:
  limits: >-
    The strip has up to 500,000 letters. Checking each beginning on its own can take 125,000,000,000 steps. With the prefix function, a few passes are enough.
  slow: >-
    Try all pairs of a beginning and an end, join them, and check if the word reads the same in both directions.
  pattern: >-
    Equal letters at both ends are never a mistake. After them, only one of the two sides can go on. This leaves the question of the longest beginning that is a mirror word, asked once for the text and once for the text backwards.
  build: >-
    Count how many letters are equal from both ends. Cut them off and keep them. For the middle part, find the longest beginning that is a mirror word. For this, build the prefix function of the part, a separator, and the part backwards. Its last value is the length. Do the same for the part backwards to get the longest end. Take the longer one and put the equal letters around it again.
  corners: >-
    The whole strip can be a mirror word. Then the middle is empty or a single letter. The two parts must not overlap. If both candidates are equally long, compare them in alphabetical order. The separator must not be a letter, so that no match goes over it.
complexity:
  time: O(n)
  space: O(n)
  why: The prefix function needs O(n) steps for a text of length n, and it is built twice.
method:
  name: Keep equal ends, then the longest mirror start
  spot:
    - A part from the front and a part from the back are joined
    - The result reads the same in both directions
    - The text is long
  steps:
    - Keep equal letters from both ends.
    - Find the longest mirror beginning of the middle.
    - Find its longest mirror end.
    - Take the longer one between the kept ends.
  why: >-
    Take any best word and suppose that it keeps fewer letters from one side than there are equal letters. Then its inner part from the other side is a mirror word that starts with such a letter, and so it also ends with it. This last letter can be taken from the other side of the strip as well, and the word stays the same. So we may say that all equal letters are kept on both sides. After them, the next letters differ, so the word cannot use letters from both ends of the middle part. What is left is a beginning or an end of the middle part that is a mirror word. And a beginning is a mirror word exactly when it is also an end of the part written backwards, which is what the prefix function looks for.
ways:
  - name: All pairs of parts
    time: O(n³)
    note: Join and check every pair. Good for testing.
  - name: Check each beginning of the middle
    time: O(n²)
    note: Fast for most texts, but slow for a text like "aaaa...ab".
  - name: Prefix function
    time: O(n)
    note: The same work for every text. The method of Manacher or hash values would do it too.
tips:
  - First take what is surely right. Here this makes the rest much simpler.
  - For a question about ends, turn the text around and use the function for beginnings again.
  - Test a text of equal letters with one other letter at the end. It is the hardest case for simple ways.
twists:
  - change: Only one letter may be taken out, at any place.
    then: Walk from both ends. At the first difference, try to leave out the left letter or the right one.
  - change: Letters can be taken out anywhere, as many as you like.
    then: This is a table over all stretches, and only for some thousands of letters.
  - change: The mirror word must use at least one letter from each end.
    then: If the first and the last letter differ, there is no solution. Otherwise nothing changes.
practice:
  name: Prefix-Suffix Palindrome (Hard version)
  url: https://codeforces.com/problemset/problem/1326/D2
bug:
  hints:
    - In the samples, the best word takes its inner part from the front.
    - Try a strip that begins with "a" and ends with "bcb". Which mirror words can you find at its end?
  broken: 'const inner = front'
  fixed: 'const inner = longer(front, back)'
  why: The inner part can also come from the back of the strip. The broken line never looks there.
---
On a paper strip, there is a word. You want to cut out one part, which can also be empty, and glue the rest together again. So you keep a beginning of the word and an end of it. Each of them can be empty.

The new word must read the same from left to right and from right to left. Find the longest such word. If there are several of this length, take the one that comes first in alphabetical order.

## Input

The first line has the word on the strip.

## Output

Print the longest word that reads the same in both directions.

## Limits

- the word has from `1` to `500,000` letters
- only the letters `a` to `z` are used
