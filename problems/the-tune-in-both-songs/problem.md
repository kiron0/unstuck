---
title: The tune in both songs
level: hard
topic: strings
added: 2026-12-30T21:30:00+06:00
summary: Two songs are written as rows of letters. Find the longest row of notes that appears in both of them in one piece.
time: 2
memory: 512
samples: 2
notes:
  - The tune gabc is in both songs. No common tune is longer.
  - The songs have no note in common.
hints:
  - Take a place in the second song. How long can a tune be that ends there and also appears in the first song? How does this change with the next note?
  - If the next note continues the tune, it gets one longer. If it does not, shorten the tune at its front until it can go on. You need a quick way to know what can follow a tune in the first song.
  - Build a machine for the first song that knows all its parts. Each place in the machine stands for a group of parts and has a link to the next shorter group. Then follow the second song through it.
quiz:
  options: [dynamic-programming, two-pointers, hashing]
  tell: >-
    You compare all parts of one long text with all parts of another one. A structure that holds every part of a text is the tool for this.
thinking:
  limits: >-
    Each song can have 200,000 notes. A table over both songs has 40,000,000,000 entries. So the work should be about the same for each note, no matter how long the songs are.
  slow: >-
    Use a table with one row for each note of the first song and one column for each note of the second one. Each entry is 1 more than the entry before both notes if the notes are equal. This works for about 5,000 notes.
  pattern: >-
    The longest tune that ends at the next note is at most one note longer than the last one. So while you read the second song, the tune only grows at the back and shrinks at the front, like a moving window.
  build: >-
    Build the suffix automaton of the first song note by note. Then start at its first place with the length 0 and read the second song. If the note has a way from the current place, take it and add 1 to the length. If not, follow the links to shorter groups until there is a way, and set the length to the longest part of the group that you reached. Remember the longest length and where it ended.
  corners: >-
    If a note does not appear in the first song at all, the length goes back to 0. There can be several longest tunes, and the one that comes first in the second song is wanted. So replace the best one only if the new one is really longer. If nothing is common, print 0 and a minus sign.
complexity:
  time: O(n + m)
  space: O(n)
  why: The machine has at most 2 × n places. While reading, each note makes the length one larger, and each link makes it smaller, so there are at most as many links as notes.
method:
  name: Machine of all parts (suffix automaton)
  spot:
    - Common parts of two long texts
    - All parts of one text are needed
    - The other text is read from left to right
  steps:
    - Build the machine for the first text.
    - Read the second text with a place and a length.
    - Go on if you can, and otherwise follow the links.
    - After a link, take the length of the new place.
  why: >-
    After each note, the length belongs to the longest part of the first song that ends at this note of the second song. A longer tune for the next note must be a tune for this note plus one note. All shorter tunes that end here are in the same group or in the groups behind the links, from long to short. If the current group has a way for the note, then the whole current tune can go on. If not, no tune of this group can, and the next candidate is the longest one of the linked group. So the first group with a way gives the longest tune. The best of all these lengths is the answer.
ways:
  - name: Table over both songs
    time: O(n × m)
    note: Easy to write, and good for testing.
  - name: Search the length by halving and compare numbers for the parts
    time: O((n + m) log n)
    note: Rolling hashes in a set. If a tune of some length is common, all shorter lengths work too.
  - name: Suffix automaton
    time: O(n + m)
    note: Exact and fast, and the machine can be used for many second songs.
tips:
  - Print the machine for a short text like abab once, with the length of each place and all links. After that, the code reads like a description.
  - Always keep the place and the length together. The length can be smaller than the longest part of the place.
  - Learn one building function by heart. The same machine counts different parts, finds repeated parts and compares texts.
twists:
  - change: Find the longest tune that is in all of ten songs.
    then: Build the machine for the shortest song. For each other song, note the best length at each place, and keep the smallest of these values.
  - change: The tune may have one wrong note.
    then: Combine the longest matches from the left and from the right at each pair of places, or use hashes with halving for each start.
  - change: The notes do not have to follow each other directly.
    then: This is another task. It needs the table over both songs, where the larger neighbour is taken if the notes differ.
practice:
  name: Longest Common Substring
  url: https://www.spoj.com/problems/LCS/
bug:
  hints:
    - In the samples, the tune is never shortened to a tune that still has more than one note.
    - After a link, how many notes does the new tune have? Is it always only one less than before?
  broken: 'length = Math.max(0, length - 1)'
  fixed: 'length = size[place]'
  why: A link can skip many lengths at once. The new place only stands for tunes up to its own size. The broken line takes away one note only, so it counts notes that are not part of a common tune.
---
Two old songs are written down as rows of letters. Each letter is a note.

You think that one of them has borrowed a tune from the other one. A tune is a row of notes that follow each other directly. You are looking for the longest tune that appears in both songs.

If there are several longest tunes, take the one that begins first in the second song.

## Input

The first line has the first song. The second line has the second song. Both have only small letters from `a` to `z`.

## Output

Print the number of notes of the longest common tune on the first line, and the tune itself on the second line. If the songs have no note in common, print `0` and then `-`.

## Limits

- each song has from `1` to `200,000` notes
