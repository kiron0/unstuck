---
title: Records in the booth
level: hard
topic: hashing
added: 2026-12-29T21:17:00+06:00
summary: A radio booth has room for a few records. The one that was played least often has to leave. Which one is it each time?
time: 3
memory: 256
samples: 2
notes:
  - Record 7 was played twice, and record 4 only once. So record 4 leaves for record 9.
  - Both records were played once. Record 1 has not been played for a longer time, so it leaves first.
hints:
  - For each record in the booth, note how often it was played and when it was played last. How do you find the one that must leave without looking at all of them?
  - Put the records into groups by the number of times they were played. In each group, the one that has waited the longest should be at the front. What happens to a record when it is played again?
  - It moves to the end of the next group. Do not search for it in the old group. Leave the old note there, and skip it later, because a newer note exists. If a record must leave, look at the groups 1, 2, 3 and so on until you find a valid note.
quiz:
  options: [geometry, two-pointers, fast-powers]
  tell: >-
    You must find things by their number at once, and count how often each one was used. The counts lead to groups.
thinking:
  limits: >-
    There are 200,000 wishes and up to 200,000 records in the booth. If you look at all records each time one must leave, this takes far too long.
  slow: >-
    Save a count and a time for each record. When the booth is full, go through all of them and take the smallest count, and then the oldest time.
  pattern: >-
    Two rules decide who leaves, first the count and then the time. If you make one group for each count, the time inside a group is right on its own, because records only join at the end.
  build: >-
    Keep one map with the last wish for each record in the booth, and one map with its count. For each count, keep a list of wishes. When a record is played, raise its count, save the number of this wish as its last one, and add this wish to the list of the new count. A note in a list is valid if it is still the last wish of its record. To find the record that must leave, begin with the list of count 1. Skip notes that are not valid, and go to the next list if there is none left.
  corners: >-
    A record that comes back into the booth begins with a count of 1 again. Remember the front of each list, so that no old note is skipped twice. If the wanted record is already there, nobody leaves, even if the booth is full. A record that has left must also be removed from the map.
complexity:
  time: O(n)
  space: O(n)
  why: Each wish makes one note, which is skipped at most once. The search through the groups takes at most n steps in total.
method:
  name: Groups by count with old notes
  spot:
    - The item that was used least often must leave
    - Ties are broken by the time of the last use
    - Items must be found by their number at once
  steps:
    - Find each item with a map.
    - Keep one list for each count, and add an item at the end when it gets there.
    - Leave old notes in the lists, and skip them later.
    - Search the groups from the lowest count upwards.
  why: >-
    A record joins the group of a count at the moment when it is played, so the notes of a group are sorted by time. The first valid note of the first group that has one is therefore the right record. It may seem slow to go through the groups from 1 each time. But if a record with count c leaves, you looked at c groups, and these c plays are gone for good. All plays together are at most n, so all searches together take at most n steps.
ways:
  - name: Look at all records
    time: O(n × k)
    note: Good for checking, or if the booth is small.
  - name: A sorted set of count, time and record
    time: O(n log n)
    note: Short in C++. Take the old entry out and put the new one in.
  - name: A heap with old notes
    time: O(n log n)
    note: Works in each language that has a heap.
  - name: Groups by count
    time: O(n)
    note: The usual form links the records of a group in both directions, so that no old notes are left.
tips:
  - Compare this rule with the simpler one, in which the record leaves that has waited the longest. There, one list is enough.
  - The number of the wish is a perfect time. No two of them are equal.
  - Test with a booth for one record. Then each new record throws out the one before.
twists:
  - change: The counts are kept when a record leaves.
    then: Never remove counts. The search from group 1 can then be slow, so use a heap or a sorted set.
  - change: All counts are halved once an hour.
    then: Build all groups again at this time. This keeps records from staying only because they were popular long ago.
  - change: A record leaves if it waited the longest, no matter how often it was played.
    then: One list is enough. Records are taken out in the middle and put back at the end.
practice:
  name: LFU Cache
  url: https://leetcode.com/problems/lfu-cache/
bug:
  hints:
    - In the samples, no record comes back after it has left.
    - A record was played five times and left. Then it comes back. What is its count now?
  broken: 'const count = (played.get(record) ?? 0) + 1'
  fixed: 'const count = last.has(record) ? played.get(record)! + 1 : 1'
  why: The broken line still knows the count from before the record left. But its count begins at 1 again when it comes back, so it is put into the wrong group.
---
A radio booth has room for `k` records. At first, it is empty. Listeners send `n` wishes, one after another, and each wish is a record that is played at once.

If the record is not in the booth, somebody brings it from the archive. If the booth is full, another record must leave before that. It is the one that was played least often since it came into the booth. If there are several such records, the one leaves that has not been played for the longest time.

If a record comes back later, its plays are counted from the beginning again.

Which record leaves for each wish?

## Input

The first line has `n` and `k`. The second line has the number of the record for each wish.

## Output

For each wish, print the number of the record that leaves, or `0` if none has to, separated by spaces.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ k ≤ 200,000`
- each record has a number from `1` to `1,000,000,000`
