---
title: One playlist
level: medium
topic: dynamic-programming
added: 2026-12-28T21:33:00+06:00
summary: Merge the playlists of two friends without changing either order, and keep the party mix as short as possible.
time: 2
memory: 256
samples: 2
notes:
  - The friends share songs 2 and 4 in the same order. The mix 1, 2, 3, 4 takes 3 + 5 + 2 + 4 minutes.
  - The orders are opposite, so only one song can be shared. The longer one saves more time.
hints:
  - Adding both playlists plays every song of both. Where can you save time?
  - You save the length of a song when both friends get it at the same moment. The shared songs must be in the same order in both lists. So look for the shared songs with the most minutes.
  - Compare the first `i` songs of one friend with the first `j` songs of the other. If the last songs are equal, share them. If not, leave out one of the two and keep the better result.
quiz:
  options: [greedy, hashing, two-pointers]
  tell: >-
    Two sequences, and you look for a common part that keeps the order but may have gaps. The best result for two beginnings depends only on slightly shorter beginnings. This is the longest common subsequence.
thinking:
  limits: >-
    Each playlist has up to 2,000 songs. All pairs of positions are 4 million, which is fine. All ways to pick songs are far too many.
  slow: >-
    Try every selection of the first playlist and test whether it also appears in the second one. There are `2^n` selections, and most of them differ only at the very end.
  pattern: >-
    Look at the last song of both lists. Either both are the same song and you share it, or at least one of them is not shared at all. In each case, the lists get shorter and the question stays the same.
  build: >-
    Let `saved` be the most minutes you can share between the first `i` and the first `j` songs. Equal songs give the value from both lists without their last song, plus the length. Otherwise take the better of leaving out one song. The answer is the length of both lists minus `saved`.
  corners: >-
    A song can appear several times in one playlist. Each of these plays can be shared only once, so the shared part must come from the row above and the column before. Two rows are enough for the whole table.
complexity:
  time: O(n × m)
  space: O(m)
  why: Each pair of positions takes one step, and only two rows are kept.
method:
  name: Compare two beginnings
  spot:
    - Two sequences, and the order has to stay
    - Gaps are allowed
    - Both have a few thousand items at most
  steps:
    - Ask for the best result of the first `i` items of one and the first `j` of the other.
    - If the last items are equal, use both, and add the result without them.
    - If they differ, one of them is not used. Take the better of the two smaller cases.
    - Fill the table row by row. An empty beginning gives `0`.
  why: >-
    Look at a best solution for two beginnings. Either the last items are paired with each other, or at least one of them is not used. If they are equal, pairing them is never worse, because one of them could take the place of any other partner. So the rule covers all cases.
ways:
  - name: Try every selection
    time: O(2ⁿ × m)
    note: Up to about 20 songs.
  - name: A full table
    time: O(n × m) time and memory
    note: Needed when you want to print the mix.
  - name: Two rows
    time: O(n × m) time, O(m) memory
    note: Enough for the length.
tips:
  - Write the table for two words with four letters by hand. Every mistake with rows and columns shows up there.
  - The shortest mix and the longest shared part are the same question. Both lengths together minus the shared part gives the mix.
  - Shift the table by one row and one column for the empty beginnings. It saves all special cases.
twists:
  - change: How many changes turn one word into another
    then: 'The same table with three moves: insert, delete, replace.'
  - change: The shared part may not have gaps
    then: A mismatch then sets the value back to `0`.
  - change: No song appears twice in a playlist
    then: Replace each song by its place in the other list, and look for the longest rising chain.
practice:
  name: LCS
  url: https://atcoder.jp/contests/dp/tasks/dp_f
bug:
  hints:
    - No song appears twice in the samples. What if one friend wants the same song twice?
    - A song is shared. Can the other friend's song at this place be shared again?
  broken: row.push(above[j + 1] + minutes[song])
  fixed: row.push(above[j] + minutes[song])
  why: The value directly above may already share the song at this place of the second list. The broken line shares it again, so one play is counted twice.
---
Two friends plan a party. Each one brings a playlist, and each insists that all of their songs are played in exactly their order. Other songs may come in between.

You make one mix that keeps both friends happy. When a song fits both playlists at the same moment, one play counts for both. Find the length of the shortest mix.

## Input

The first line has `k`, `n` and `m`. There are `k` different songs, and the second line has the length of each in minutes. The third line has the `n` songs of the first playlist, and the fourth line has the `m` songs of the second one. A song is given by its number from `1` to `k`.

## Output

Print the length of the shortest mix in minutes.

## Limits

- `1 ≤ k ≤ 2,000`
- `1 ≤ n, m ≤ 2,000`
- Every song is between `1` and `1,000` minutes long
- A playlist can contain a song more than once
