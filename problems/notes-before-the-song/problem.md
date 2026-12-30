---
title: Notes before the song
level: medium
topic: strings
added: 2026-12-30T08:20:00+06:00
summary: A song should sound the same forwards and backwards, but you can only add notes before its start. How few are enough?
time: 1
memory: 256
samples: 2
notes:
  - The song begins with "gag", which is the same in both directions. So only "ce" must come in front, turned around.
  - The song is already the same in both directions.
hints:
  - Think of the finished song. Its middle is somewhere in the old song. What does this say about the first notes of the old song?
  - The old song begins with a part that is the same in both directions. The rest must appear in front, turned around. So you want the longest such beginning.
  - Write the song, then a sign that is no note, and then the song backwards. A beginning that is the same in both directions is at the start of this text and also at its end.
quiz:
  options: [graphs, prefix-sums, bits]
  tell: >-
    The beginning of a text is compared with a text that is turned around. This is a question about letters in a row and where they repeat.
thinking:
  limits: >-
    The song has up to 200,000 notes. To test each beginning by itself takes up to ten billion steps.
  slow: >-
    Try each beginning, from the longest to the shortest, and test if it is the same in both directions.
  pattern: >-
    A beginning that is the same in both directions is also the end of the backward song. To find the longest part that is both a start and an end of a text, there is a well-known fast method.
  build: >-
    Join the song, a separator and the backward song. For each place in this text, compute the length of the longest part that ends there and is also a beginning of the text, but not the whole text so far. The value at the last place is the length of the longest good beginning. Take the rest of the song, turn it around, and put it in front.
  corners: >-
    The separator is needed. Without it, the start and the end can overlap in the middle and get longer than the song. A single note is always the same in both directions, so at most n - 1 notes are added. If the whole song is good, nothing is added.
complexity:
  time: O(n)
  space: O(n)
  why: The joined text has 2 × n + 1 signs. While computing the lengths, the current length can only fall as often as it has grown before.
method:
  name: Meet the backward text
  spot:
    - The longest beginning that is the same in both directions
    - Only one end of a text may be changed
    - Testing each length is too slow
  steps:
    - Join the text, a separator and the backward text.
    - Compute the longest start that is also an end.
    - The last value is the length of the good beginning.
    - Turn the rest around and use it.
  why: >-
    The finished song is some new notes followed by the old song, and it is the same in both directions. So its last notes, turned around, are the new notes, and what is left between them is a beginning of the old song that is the same in both directions. The longer this beginning, the fewer notes are new. A beginning P is the same in both directions exactly if P equals P backwards. And P backwards is the end of the backward song with this length. So in the joined text, P is a start and an end. The separator makes sure that such a part is never longer than the song.
ways:
  - name: Test each beginning
    time: O(n²)
    note: Often quick, but very slow for songs like "aaaa...ab".
  - name: Start that is also an end
    time: O(n)
    note: One list of numbers, always fast.
  - name: Numbers for beginnings
    time: O(n)
    note: Compute a hash of each beginning and of the same part backwards at the same time. When both are equal, the part is good with a very high chance.
  - name: Longest part around each middle
    time: O(n)
    note: A special method finds for each middle how far the notes are the same in both directions. Take the largest one that reaches the start.
tips:
  - When two texts are joined to compare them, put a sign in between that appears in neither of them.
  - Test with songs of only one or two different notes. Overlaps show up there.
  - If a task asks for the longest part that is both a start and an end, think of the prefix function.
twists:
  - change: You can only add notes behind the song.
    then: Turn the song around, solve the same task, and turn the result around.
  - change: You can add notes anywhere.
    then: Then you need a table for all parts of the song. The number of new notes is n minus the longest row that you can keep.
  - change: You can only remove notes from the start or the end.
    then: Then you look for the longest part anywhere in the song that is the same in both directions.
practice:
  name: Shortest Palindrome
  url: https://leetcode.com/problems/shortest-palindrome/
bug:
  hints:
    - In the samples, the song and the backward song do not overlap when they are joined.
    - Write "aaba" and behind it "abaa". What is the longest part that is both a start and an end?
  broken: 'const both = `${song}${turned}`'
  fixed: 'const both = `${song}|${turned}`'
  why: Without the separator, a start can go on into the backward song. For "aaba", the program finds five notes and thinks that the whole song is good.
---
A composer has written a song. It is a row of notes, and each note has a letter from `a` to `g`.

Now the composer has a new idea. The song should be exactly the same if you play it backwards. But the song is already printed, and the only free space on the paper is before the first note. So notes can only be added at the start.

What is the shortest song that the composer can get in this way?

## Input

One line with the notes of the song.

## Output

Print the shortest possible new song.

## Limits

- the song has from `1` to `200,000` notes
