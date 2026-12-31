---
title: The same song too soon
level: easy
topic: hashing
added: 2026-12-31T10:20:00+06:00
summary: A radio station promises a break between two plays of the same song. How often is the promise broken?
time: 1
memory: 256
samples: 2
notes:
  - The second song 5 comes 3 places after the first one, so it is too soon. The second song 8 comes 4 places after the first one, and this is fine.
  - Only the song 4 is played twice, and its plays are next to each other.
hints:
  - Take one play in the middle of the list. Which earlier play of the same song is the only one that matters?
  - The latest one before it. If this one is far enough away, all others are even farther away. How can you find it without looking back?
  - Walk through the list with a notebook. For each song, note the place where it was played last. Look into the notebook first, then write the new place down.
quiz:
  options: [queues, two-pointers, binary-search]
  tell: >-
    For each item you need one fact about an earlier equal item. A map from the item to this fact answers it at once.
thinking:
  limits: >-
    There are up to 200,000 plays, and the break can be as long as the whole list. Looking back over the break for each play takes up to 20,000,000,000 steps.
  slow: >-
    For each play, look at the k plays before it and search for the same song. This is fine if k is small.
  pattern: >-
    Of all earlier plays of the same song, only the latest one counts. So one number for each song is enough, and it is replaced whenever the song is played again.
  build: >-
    Go through the list and keep a map from each song to its last place. For each play, look up the song. If it is there, and the distance from its last place to the current one is at most k, count one more. Then store the current place for this song in any case.
  corners: >-
    Look first and store afterwards, or each play finds itself. The first play of a song is never too soon. If a song is played three times in a row, there are two plays that come too soon. The place must also be updated when the play was too soon.
complexity:
  time: O(n)
  space: O(n)
  why: Each play needs one look into the map and one entry.
method:
  name: Remember the last place of each item
  spot:
    - Equal items and the distance between them
    - Only the closest earlier one matters
    - The list is read once from left to right
  steps:
    - Keep a map from item to last place.
    - Look up the item first.
    - Compare the distance with the limit.
    - Store the new place.
  why: >-
    When you reach a play, the map holds the latest earlier place of every song, because each play has replaced the entry of its own song. If the distance to this place is more than k, then every other earlier play of the song is even farther away. If it is at most k, the promise is broken, and you have found a play that proves it. So one look decides each play correctly.
ways:
  - name: Look back over the break
    time: O(n × k)
    note: No memory needed. Good for testing and for a short break.
  - name: Set with the last k songs
    time: O(n)
    note: Add each new song and take out the one that is now too far away. Needs memory only for k songs.
  - name: Map with the last place
    time: O(n)
    note: One entry for each song, and nothing has to be removed.
tips:
  - Before you store many facts about the past, ask which of them can still matter.
  - The order of looking and storing decides if an item can meet itself. Say it out loud before you write it.
  - If k changes from question to question, store for each play its distance to the last equal one. Then you only have to compare.
twists:
  - change: You want the shortest distance between two equal songs in the whole list.
    then: Use the same map, and keep the smallest distance.
  - change: Two songs count as equal if their lengths differ by at most t seconds.
    then: Put the last k lengths into boxes of size t + 1, and check the same box and its two neighbours.
  - change: The list repeats all day, so the end is followed by the beginning.
    then: Walk through the list twice, and count only in the second round.
practice:
  name: Contains Duplicate II
  url: https://leetcode.com/problems/contains-duplicate-ii/
bug:
  hints:
    - In the samples, no song is played more than twice.
    - A song is played at the places 1, 5 and 6, and k is 2. Which place should the notebook have at the end?
  broken: 'if (!last.has(song)) last.set(song, place)'
  fixed: 'last.set(song, place)'
  why: The broken line keeps the first place of each song forever. The third play is then compared with the first one, although the second one is much closer.
---
A radio station makes a promise to its listeners. After a song has been played, it does not come again among the next `k` songs.

Someone wrote down all songs of one day in order. Each song has a number. A play breaks the promise if the same song was already played somewhere in the `k` places before it.

How many plays break the promise?

## Input

The first line has `n`, the number of plays, and `k`. The second line has the numbers of the `n` songs in the order in which they were played.

## Output

Print the number of plays that break the promise.

## Limits

- `1 ≤ k ≤ n ≤ 200,000`
- each song has a number from `1` to `1,000,000,000`
