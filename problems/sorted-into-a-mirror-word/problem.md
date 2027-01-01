---
title: Sorted into a mirror word
level: hard
topic: bits
added: 2027-01-01T19:12:00+06:00
summary: Find the longest stretch of a row whose letters can be arranged into a word that is its own mirror.
time: 2
memory: 256
samples: 2
notes:
  - The stretch "abcab" has two "a", two "b" and one "c". It can be arranged as "abcba". The whole row has one "d" and one "c" without a partner, so it does not work.
  - No two letters are equal, so a stretch of two letters never works. One letter always does.
hints:
  - When can letters be arranged into a mirror word? Think about how often each letter appears.
  - At most one letter may appear an odd number of times. So only odd or even counts for each letter. How can you write this down for 20 letters in one number?
  - Each beginning of the row has such a number. For a stretch, compare the numbers of two beginnings. They must be equal, or differ in exactly one bit. Which earlier beginning is the best one for each end?
quiz:
  options: [two-pointers, strings, dynamic-programming]
  tell: >-
    For each letter, only odd or even matters. This is one bit for each letter, and two equal beginnings of a row cancel each other.
thinking:
  limits: >-
    There are up to 200,000 letters, so there are about 20,000,000,000 stretches. But there are only 20 kinds of letters. For each end, 21 looks into a table are enough.
  slow: >-
    Check every stretch and count how often each letter appears in it.
  pattern: >-
    A mirror word has pairs of equal letters, and one letter can stand alone in the middle. So the order plays no role, and the counts matter only as odd or even.
  build: >-
    Go through the row and keep a number with one bit for each letter. A letter switches its bit. For each number, remember the first place where it came up. At each place, look for the first place with the same number. Also look for the first places with the numbers that differ in exactly one bit. The largest distance is the answer. The empty beginning has the number 0 at place 0.
  corners: >-
    A single letter always works, so the answer is at least 1. The window cannot simply grow and shrink, because a longer stretch can work again after a shorter one failed. Keep only the first place for each number, never a later one.
complexity:
  time: O(n × k)
  space: O(2ᵏ)
  why: Here k is 20, the number of letters. Each place looks at k + 1 entries of the table.
method:
  name: One bit for odd or even
  spot:
    - Letters of a stretch can be in any order
    - Only odd or even counts matter
    - There are few kinds of letters
  steps:
    - Switch a bit for each letter on the way.
    - Remember the first place of each number.
    - Look for the same number.
    - Look for numbers with one other bit.
  why: >-
    Letters can be arranged into a mirror word exactly when at most one count is odd. Pairs go to both sides, and a single letter goes into the middle. The count of a letter in a stretch is the count up to its end minus the count before its start. This is even exactly when both are even or both are odd, so when the bits of both beginnings are equal. So a stretch works exactly when the two numbers differ in no bit or in one. For a fixed end, the longest stretch starts at the earliest fitting place, and the table knows the first place for each number.
ways:
  - name: Check all stretches
    time: O(n²)
    note: With counts that are kept up to date. Good for testing.
  - name: Each length from long to short
    time: O(n²)
    note: Move a window of each length. Fast only if the answer is long.
  - name: Table of first places
    time: O(n × k)
    note: The best way for few kinds of letters.
tips:
  - If only odd or even matters, a count becomes a single bit, and adding becomes XOR.
  - To find the longest stretch, keep the first place of each value. To count the stretches, keep how often each value came up.
  - Do not forget the empty beginning. Without it, a stretch from the first letter is never found.
twists:
  - change: The number of such stretches is asked.
    then: Keep for each number how often it came up, and add these counts.
  - change: Each letter must appear an even number of times.
    then: Look only for the same number. This is one look for each place.
  - change: All letters of a large alphabet can appear.
    then: Use a map instead of a table, since at most n + 1 numbers come up.
practice:
  name: Find Longest Awesome Substring
  url: https://leetcode.com/problems/find-longest-awesome-substring/
bug:
  hints:
    - In the samples, no number comes up at two places.
    - Try the row "aaaa". The number 0 comes up at the places 0, 2 and 4. Which place does the broken code remember?
  broken: 'first[bits] = place'
  fixed: 'if (first[bits] === NEVER) first[bits] = place'
  why: The longest stretch needs the first place with this number. The broken line replaces it with a later one, so the stretches get too short.
---
A long row of letters is given. You may choose a stretch of it, which means some letters that stand next to each other. Then you may put the letters of this stretch into any order.

You want to get a mirror word, a word that reads the same from left to right and from right to left. How long is the longest stretch with which this is possible?

## Input

The first line has the row of letters.

## Output

Print the length of the longest stretch.

## Limits

- there are from `1` to `200,000` letters
- only the 20 letters from `a` to `t` are used
