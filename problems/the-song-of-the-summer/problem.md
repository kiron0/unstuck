---
title: The song of the summer
level: easy
topic: hashing
added: 2026-12-31T20:20:00+06:00
summary: Find the shortest part of a radio log in which one song is played as often as the top song in the whole log.
time: 2
memory: 256
samples: 2
notes:
  - Song 7 was played three times, more often than any other. The part from its first to its last time is 7, 3, 7, 5, 7.
  - Songs 4 and 9 were both played twice. For song 4, you need 2 songs in a row, and for song 9 you need 4.
hints:
  - How often was the top song played? How do you find this with one walk through the log?
  - Take one of the top songs. Which part of the log must you have at least, so that no play of this song is missing?
  - It goes from the first to the last play of this song. So note for each song how often it was played and where its first play was. When a song comes again, the part from its first play to here is a candidate. More plays always win, and with equally many plays, the shorter part wins.
quiz:
  options: [two-pointers, prefix-sums, heaps]
  tell: >-
    You ask about each single song at any time, how often and since when. A map with a short note for each song answers this in one step.
thinking:
  limits: >-
    The log has up to 200,000 plays, so looking at all parts is far too slow. Song numbers go up to 1,000,000,000, so a table with a place for each number is too large. A map with the songs that really appear is fine.
  slow: >-
    For each start, walk to the right and count the songs until one of them has enough plays. This takes n² steps.
  pattern: >-
    A part with as many plays of a song as the whole log must hold all of its plays. So for each song, there is only one shortest part. The count, the first place and the last place of each song are all you need.
  build: >-
    Walk through the log with a map from song to count and first place. Update the note of the song at this place. The candidate is its count together with the length from its first place to here. Keep the best candidate, first by the larger count, then by the smaller length.
  corners: >-
    Several songs can share the top count, and then the shortest part counts. If each song was played only once, the answer is 1. A candidate that is good now can be beaten later by a higher count, even if that part is much longer.
complexity:
  time: O(n)
  space: O(n)
  why: Each play changes one note in the map and is compared once.
method:
  name: A short note for each value
  spot:
    - The most common value matters
    - All its places must be inside one stretch
    - Values are too large for a table
  steps:
    - Note count and first place for each value.
    - Update the note at each step.
    - Compare by count first, then by length.
    - Keep the best pair.
  why: >-
    Say that the top song was played c times. A part in which some song has c plays must contain all plays of that song, because no song has more than c. So the part starts at its first play or earlier, and ends at its last play or later. The shortest one is exactly from the first to the last play. When the walk reaches the last play of a top song, its count is c, and this part is a candidate. No candidate has a higher count, so at the end the best one has the count c and the smallest length among all top songs.
ways:
  - name: All parts
    time: O(n²)
    note: Start at each place and count. Good for testing.
  - name: Two walks
    time: O(n)
    note: First find the count, the first and the last place of each song, and then go through all songs. Very easy to follow.
  - name: Moving window
    time: O(n)
    note: Find the top count first. Then move two ends along the log until some song has this count. It works too, but the map gives the answer directly.
  - name: One walk with a map
    time: O(n)
    note: The candidates are compared while they appear.
tips:
  - A map can hold more than a count. A first place, a last place or a sum cost nothing extra.
  - If you compare by two things, write the more important one first and the other one only for ties.
  - Ask what a solution must contain. Here all plays of one song are needed, and then nothing is left to choose.
twists:
  - change: The part must have the song at least half as often as the top count.
    then: Now not all plays are needed. Keep all places of each song, and look at each group of neighbouring plays of the right size.
  - change: New plays are added at the end, and you want the answer after each one.
    then: Nothing changes. The best candidate so far is the answer for the log so far.
  - change: You want the longest part in which no song is played more than twice.
    then: Use a moving window. When a song appears for the third time, move the left end past its first play in the window.
practice:
  name: Degree of an Array
  url: https://leetcode.com/problems/degree-of-an-array/
bug:
  hints:
    - In the samples, the first song that reaches the top count is also the one with the shortest part.
    - Two songs are played twice. The first pair is far apart, and the second pair is close together. Which one does the program keep?
  broken: 'if (plays > best) {'
  fixed: 'if (plays > best || (plays === best && length < shortest)) {'
  why: The broken line only looks at the number of plays. If a later song reaches the same number in a shorter part, it is ignored.
---
A radio station writes down every song that it plays, one after another. Each song has a number. At the end of the summer, the log has `n` entries.

The song of the summer is the one that was played most often. There can be more than one such song.

For a short film, the station wants to play a part of its log again, without leaving anything out. In this part, one song has to be played as often as the song of the summer was played in the whole log.

How many songs does the shortest such part have?

## Input

The first line has `n`. The second line has `n` numbers, the songs in the order in which they were played.

## Output

Print the number of songs in the shortest part.

## Limits

- `1 ≤ n ≤ 200,000`
- each song has a number from `1` to `1,000,000,000`
