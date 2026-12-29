---
title: Radio jingle
level: hard
topic: strings
added: 2026-12-29T06:15:00+06:00
summary: A song starts and ends with the same jingle. Find the one that sticks best, by its length and how often it is heard.
time: 1
memory: 256
samples: 2
notes:
  - The jingle "lala" is heard twice, and its two places overlap. That makes 4 × 2 = 8. The shorter "la" is heard three times, which makes only 6.
  - Only "dum" is both at the start and at the end.
hints:
  - First forget how often a jingle is heard. How do you find all beginnings of the song that are also at its end?
  - Take the longest one. Every shorter one is at the start and at the end of this one too. So one number for each beginning of the song leads to all of them, and this is the prefix function.
  - Now count. If a beginning with length i ends at some place, then the longest shorter one that fits ends there too. So hand the counts down, from long to short.
quiz:
  options: [two-pointers, heaps, greedy]
  tell: >-
    The start of a text is compared with other parts of the same text. For each beginning, the longest part that is also its end tells you everything.
thinking:
  limits: >-
    The song has 300,000 letters. There can be almost as many jingles, and each one can be heard at many places. So you cannot search for each jingle on its own.
  slow: >-
    For each length, compare the start with the end, and if they are equal, go through the song and count. In a song like "aaaa" this is more than n² steps.
  pattern: >-
    Jingles are inside each other like boxes. The second longest one is the longest one of the longest, and so on. The same is true for the places where they end. If a long beginning ends at a place, all shorter ones in its chain end there too. So each count is passed on once, to the next shorter one.
  build: >-
    Compute the prefix function. For each length, it has the longest shorter beginning that is also an ending. Give each length a count of one, for the start of the song. Then go from the longest length to the shortest, and add each count to the count of the next shorter one. At last, follow the chain from the whole song and compare length times count.
  corners: >-
    The whole song is not a jingle, so start with the next one in the chain. If the chain is empty, print 0. Places may overlap, and the counts get this right without extra work. If two jingles are equally good, the longer one wins. You meet it first in the chain, so only replace it when a later one is really better.
complexity:
  time: O(n)
  space: O(n)
  why: The prefix function takes linear time. Then each length passes on its count once.
method:
  name: Hand counts down the chain
  spot:
    - You compare the start of a text with parts of the same text
    - You need all lengths for which start and end are equal
    - You count how often each beginning appears
  steps:
    - Compute the prefix function for all beginnings.
    - Give each length a count of one.
    - Go from long to short, and add each count to the next shorter length in the chain.
    - Follow the chain from the full length to list all jingles.
  why: >-
    For each place in the song, look at the longest beginning that ends there. It is counted at exactly one length, and all other beginnings that end there are in its chain. When you go from long to short, a count is complete before it is passed on, since only longer lengths add to it. So in the end, each length has received one for every place where it ends.
ways:
  - name: Compare and search for each length
    time: O(n²) or more
    note: Up to about 2,000 letters.
  - name: The Z function
    time: O(n)
    note: For each place, how far the text agrees with its start. A length is heard at all places with at least this value, so running totals give the counts.
  - name: The prefix function with counts
    time: O(n)
    note: Shortest, and the chain lists the jingles in order.
tips:
  - Store the prefix function by length and not by place. Then the chain needs no "minus one".
  - Test with a text of equal letters. There, everything overlaps, and small mistakes become visible.
  - The Z function and the prefix function hold the same knowledge. Learn one of them really well.
twists:
  - change: Print all jingles with their counts
    then: Follow the chain and print each one. There are at most n of them.
  - change: How often does each beginning of one text appear in another text?
    then: Put both together with a sign between them that is in neither, and count only the places in the second one.
  - change: The places must not overlap
    then: Walk through the song for each length, and jump ahead after each match. With the Z function and a structure for the next good place, this takes n + n/2 + n/3 and so on.
practice:
  name: Prefixes and Suffixes
  url: https://codeforces.com/problemset/problem/432/D
bug:
  hints:
    - In the samples, the best jingle is only heard at the start and at the end.
    - A long beginning is heard three times. How many times does the next shorter one get from it?
  broken: 'times[border[length]] += 1'
  fixed: 'times[border[length]] += times[length]'
  why: The broken line passes on a single count for each length. But a beginning that is heard many times brings all of these places to the next shorter one.
---
The words of a song are written as one line of small letters. A jingle is a part that the song starts with and also ends with. It is shorter than the whole song, but its place at the start and its place at the end may overlap.

A jingle can also be heard in the middle. The more letters it has and the more often it is heard, the better it sticks. So its score is its length times the number of places in the song where it appears. These places may overlap too, and the start and the end count as well.

Find the jingle with the highest score. If there are several, take the longest one.

## Input

One line with the song.

## Output

Print the length of the best jingle and the number of places where it appears. If the song has no jingle, print `0`.

## Limits

- The song has between `1` and `300,000` letters from `a` to `z`
