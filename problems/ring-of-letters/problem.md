---
title: Ring of letters
level: hard
topic: strings
added: 2026-12-29T14:17:00+06:00
summary: Letters stand around a carousel. Where must you start to read the word that comes first in a dictionary?
time: 2
memory: 256
samples: 2
notes:
  - From place 4, you read abba. No other start gives a smaller word.
  - The words from the places 1 and 4 are both acbacb.
hints:
  - Compare two starts letter by letter. When they differ for the first time, one of them loses. What else do you know then, apart from the loser itself?
  - Suppose the start i loses against j after k equal letters. Then the start i + 1 loses against j + 1, the start i + 2 loses against j + 2, and so on, up to i + k. So all of these can be left out at once.
  - Keep two candidates i and j. Compare them, and let the loser jump behind all starts that have just lost with it. If both stand at the same place, move one of them on. Stop when one of them leaves the ring, or when all n letters are equal.
quiz:
  options: [union-find, bits, geometry]
  tell: >-
    Two readings of the same text are compared letter by letter, and equal parts should not be read again.
thinking:
  limits: >-
    With 200,000 letters, there are as many words of the same length. To write them all down would take 40 billion letters.
  slow: >-
    Compare each start with the best one so far. This is fast for normal words, but for a ring with many equal letters, each comparison is long.
  pattern: >-
    A long comparison is not wasted. It shows that many starts have lost together. So each step that reads k letters also removes k + 1 starts, and the total work stays small.
  build: >-
    Start with i = 0, j = 1 and k = 0. Compare the letters at i + k and j + k, and go around the ring if needed. If they are equal, add 1 to k. If not, the one with the larger letter jumps by k + 1, and k starts at 0 again. If i and j meet, move j on by 1. At the end, the smaller one of i and j is the first best start. If k has reached n, both starts give the same word, and their distance tells how often this happens.
  corners: >-
    At the end, one candidate may lie outside the ring, so take the smaller one. If all letters are equal, each start gives the same word. A ring with one letter has no second candidate.
complexity:
  time: O(n)
  space: O(1)
  why: Each comparison that ends with a difference moves a candidate as far as it has read. Together, both can move by at most 2n.
method:
  name: Two candidates that jump
  spot:
    - The smallest or largest rotation of a text
    - Two rings must be compared, no matter where they begin
    - Many starts are possible, but only one can win
  steps:
    - Take two different starts and compare them.
    - At the first difference, find the loser.
    - Let the loser jump over all starts that lose for the same reason.
    - Go on until only one candidate is inside the ring.
  why: >-
    Let i lose against j after k equal letters. Take any start i + d with d up to k. Its word and the word from j + d are equal for k - d letters, and then the same difference comes. So i + d loses against j + d and cannot be the best one. That is why the jump never skips a best start. If a start is a best one, only another start with the same word can stay beside it. Then all n letters are equal, and the loop stops.
ways:
  - name: Compare each start with the best one so far
    time: O(n²)
    note: Good for short or mixed texts.
  - name: Rolling hash and a search with halves
    time: O(n log n)
    note: Finds the first difference of two starts quickly. Longer code.
  - name: Two candidates that jump
    time: O(n)
    note: The shortest fast solution.
tips:
  - Use the remainder after division by n to go around the ring, or write the text twice in a row.
  - Test aaaa, abab and a word whose best start is its last letter.
  - To check if two rings are the same, compare their smallest words.
twists:
  - change: You want the largest word in place of the smallest one.
    then: Turn the comparison around. Everything else stays.
  - change: The ring can also be read backwards.
    then: Find the best start for the turned text as well, and compare the two words.
  - change: How many different rings are there in a long list?
    then: Replace each ring by its smallest word, and count the different words in a set.
practice:
  name: Minimal Rotation
  url: https://cses.fi/problemset/task/1110
bug:
  hints:
    - In the samples, at most two starts give the best word.
    - The two candidates give the same word. Are they the only ones?
  broken: 'const count = k === n ? 2 : 1'
  fixed: 'const count = k === n ? n / Math.abs(i - j) : 1'
  why: The broken line only counts the two candidates. But if the same word comes back after some steps, it comes back again and again, all the way around the ring.
---
There are `n` letters on the edge of a carousel. If you start at one of them and walk once around the carousel, you read a word with `n` letters.

Which start gives the word that comes first in a dictionary? And how many starts give exactly this word?

## Input

The only line has the letters, in the order in which you walk past them.

## Output

Print the place of the first best start, counted from `1`, and the number of starts that give this word.

## Limits

- there are from `1` to `200,000` letters from `a` to `z`
