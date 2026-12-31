---
title: Most wished songs
level: easy
topic: hashing
added: 2026-12-31T08:20:00+06:00
summary: Listeners of a radio show send in song wishes. Find the songs that were wished most often.
time: 1
memory: 256
samples: 2
notes:
  - The song moon was wished three times, and rain twice. All others got only one wish.
  - All three songs are printed, because k is 3.
hints:
  - First you need the number of wishes for each song. How do you count names quickly?
  - Use a map from the name to its count. Now you want the songs with the largest counts. You could sort them. But what is the largest possible count?
  - No song can have more than n wishes. So make one box for each count from 1 to n, and put each song into the box of its count. Then go through the boxes from the last one, and stop after k songs.
quiz:
  options: [heaps, strings, tries]
  tell: >-
    You count how often each thing appears. A map from things to counts does this in one walk.
thinking:
  limits: >-
    There are up to 200,000 wishes. If you compare each wish with all others, this takes 40,000,000,000 steps. Counting with a map needs only one step for each wish.
  slow: >-
    For each song, go through all wishes and count. Then look for the largest count k times. This is fine for a few thousand wishes.
  pattern: >-
    Counts are small whole numbers between 1 and n. Such numbers can be sorted without comparing them, by putting the things into numbered boxes.
  build: >-
    Go through the wishes and count each song in a map. Put the songs into alphabetical order. Then go through them, and add each one to the box with the number of its count. Inside each box, the songs are now in the right order. Go through the boxes from the largest number down, and print the songs until you have k of them.
  corners: >-
    Songs with the same count must be printed in alphabetical order. The number k can be equal to the number of different songs. All wishes can be for the same song, so there must be a box for n.
complexity:
  time: O(n + d log d)
  space: O(n)
  why: Here d is the number of different songs. Counting and the boxes take one walk each, and only the names are sorted.
method:
  name: Count, then put into boxes by count
  spot:
    - The most frequent things are wanted
    - Counts cannot be larger than n
    - Only the first k matter
  steps:
    - Count everything in a map.
    - Make a box for each possible count.
    - Put each thing into its box.
    - Read the boxes from the back.
  why: >-
    Every song is in exactly one box, and the number of the box is its count. So all songs in a later box have more wishes than all songs in an earlier one. Reading from the back gives the counts from large to small. Inside a box, all counts are equal, and the songs were added in alphabetical order, so they come out in this order too. This is exactly the order that is asked for, and the first k songs are the answer.
ways:
  - name: Count each song again and again
    time: O(n × d)
    note: No map. Good for testing.
  - name: Map and sorting by count
    time: O(n + d log d)
    note: Compare the counts first, and the names if they are equal. Short, and fast enough here.
  - name: Map and a small heap
    time: O(n + d log k)
    note: Keep only the k best songs so far. Useful if d is huge and k is small.
  - name: Map and boxes
    time: O(n)
    note: For the counts, no comparing is needed at all.
tips:
  - If values are whole numbers in a small range, boxes are faster than sorting and often simpler.
  - Sort by the less important rule first, and then put things into boxes by the more important one. The first order stays inside the boxes.
  - In JavaScript, a map gives back its keys in the order in which they were added, and not in alphabetical order.
twists:
  - change: The wishes come all day long, and you want the best k at any moment.
    then: Keep the songs in a sorted tree by count, and move a song when it gets a new wish.
  - change: There are too many different songs for the memory.
    then: Keep a fixed number of counters, and lower all of them when a new song finds no free one. This finds all songs with a large share.
  - change: You want the songs that were wished exactly once.
    then: Read only the first box.
practice:
  name: Top K Frequent Elements
  url: https://leetcode.com/problems/top-k-frequent-elements/
bug:
  hints:
    - In the samples, songs with the same count were wished in alphabetical order.
    - Two songs have one wish each, and the later one in the alphabet was wished first. What is printed?
  broken: 'for (const song of wishes.keys()) boxes[wishes.get(song)!].push(song)'
  fixed: 'for (const song of [...wishes.keys()].sort()) boxes[wishes.get(song)!].push(song)'
  why: The broken line takes the songs in the order of their first wish. For equal counts, the alphabetical order is asked for, so the songs must be sorted before they go into the boxes.
---
A radio show plays only what its listeners want. All day long, people send in the name of a song.

At the end of the day, the team makes a list with the `k` songs that got the most wishes. Songs with more wishes come first. If some songs have the same number of wishes, they are sorted by name, like in a dictionary.

## Input

The first line has `n`, the number of wishes, and `k`. Each of the next `n` lines has the name of a song.

## Output

Print `k` lines. Each one has the name of a song and the number of its wishes.

## Limits

- `1 ≤ n ≤ 200,000`
- `k` is from `1` to the number of different songs
- each name has from `1` to `10` small letters from `a` to `z`
