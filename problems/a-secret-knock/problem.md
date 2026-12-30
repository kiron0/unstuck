---
title: A secret knock
level: medium
topic: strings
added: 2026-12-30T20:30:00+06:00
summary: A long row of sounds may contain a secret sign many times. Count all its places, and how many fit without overlapping.
time: 1
memory: 256
samples: 2
notes:
  - The sign aba begins at the places 1, 3 and 5. The first and the third one do not share a sound, so 2 fit without overlapping.
  - The sign never appears.
hints:
  - Compare the sign with the sounds from the first place. When a sound does not fit, you could start again one place later. What do you already know about the sounds that did fit?
  - The sounds that fitted are the beginning of the sign. Perhaps their end is again a beginning of the sign. Then you do not have to go back in the row at all.
  - Prepare for each beginning of the sign its longest shorter beginning that is also its end. When a sound does not fit, jump to this shorter one and try again.
quiz:
  options: [hashing, two-pointers, stacks]
  tell: >-
    You look for one text in another one and want to use what you have already read. This is a search with the borders of the word.
thinking:
  limits: >-
    There can be 500,000 sounds, and the sign can be long too. If all sounds are equal, comparing at each place takes up to 62,500,000,000 steps. Each sound should be read only once.
  slow: >-
    At each place, compare the sign letter by letter. For usual texts, most places fail at once. But for rows like aaaa, it gets very slow.
  pattern: >-
    After a mistake, the last sounds are known. They are a beginning of the sign. So the next possible start is where an end of this beginning is again a beginning of the sign.
  build: >-
    First compare the sign with itself. For each length, store the longest shorter beginning that is also the end. Then read the row from left to right and remember how many letters of the sign fit now. If the next sound does not fit, jump to the stored shorter length until it fits or nothing is left. When the whole sign fits, count it. If it starts after the last chosen place has ended, choose it for the second number too.
  corners: >-
    After a full sign, the search must go on with its longest border, and not from zero. Otherwise, overlapping places are missed. One jump may not be enough. The sign can be longer than the row.
complexity:
  time: O(n + m)
  space: O(n + m)
  why: Each sound makes the fitting part at most one letter longer, and each jump makes it shorter. So there cannot be more jumps than sounds.
method:
  name: Search with borders (KMP)
  spot:
    - All places of one word in a long text
    - The word repeats parts of itself
    - The text is read only once
  steps:
    - Work out the longest border for each beginning of the word.
    - Read the text and keep the length that fits.
    - Jump to the border when a letter does not fit.
    - Report a place when the whole word fits.
  why: >-
    The remembered length is always the longest beginning of the sign that ends at the current sound. The next one must be such a beginning plus one letter. All shorter beginnings that end at the same sound are borders of the longest one, and following the stored values visits all of them from long to short. So the first one that can be extended is the longest. For the second number, taking the place that ends first is always right, because it leaves the most room for the rest.
ways:
  - name: Compare at each place
    time: O(n × m)
    note: Quick for normal texts, but slow for repeated ones.
  - name: Numbers for all windows
    time: O(n + m)
    note: A rolling hash compares windows as numbers. It is easy to change for more words, but there is a tiny chance of a mistake.
  - name: Search with borders
    time: O(n + m)
    note: Always exact, and the text can come letter by letter.
tips:
  - "Work through the sign ababaca by hand once. Write below each letter how long the border is. After that, the code is easy to remember."
  - Use the same small function for the sign and for the row. Both do the same step, they only read different letters.
  - Many languages have a built-in search. It is fine in daily work, but know what it does with rows like aaaa.
twists:
  - change: One letter of the sign may be wrong.
    then: Work out how much fits from the front and from the back at each place, and add both.
  - change: There are many signs at once.
    then: Put them into a tree of letters and give each place a link to its longest border.
  - change: The sign has free places that fit to every letter.
    then: Borders do not work here. Compare with bit rows or with products of numbers.
practice:
  name: String Matching
  url: https://cses.fi/problemset/task/1753
bug:
  hints:
    - In the samples, one jump is always enough.
    - What happens if the shorter beginning does not fit to the next sound either?
  broken: 'if (same && sign[same] !== sound) same = border[same]'
  fixed: 'while (same && sign[same] !== sound) same = border[same]'
  why: After one jump, the next letter may still not fit, although an even shorter beginning would. The broken line gives up too early and starts from the wrong length, so some places are missed.
---
You sit in an old house and write down every sound from the wall. Each kind of sound gets a letter, so you have a long row of letters.

A friend has told you about a secret sign. It is a short row of letters, too. You want to know how often the sign appears in your row. It can appear at places that overlap.

But maybe nobody can knock two signs at the same time. So you also want to know the largest number of places that you can choose so that no two of them overlap.

## Input

The first line has the row of sounds. The second line has the sign. Both have only small letters from `a` to `z`.

## Output

Print two numbers, how often the sign appears and how many of these places you can choose without any overlap.

## Limits

- the row has from `1` to `500,000` letters
- the sign has from `1` to `500,000` letters
