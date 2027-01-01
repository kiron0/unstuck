---
title: One guest who meets everybody
level: medium
topic: binary-search
added: 2027-01-02T02:18:00+06:00
summary: Each guest stays at a café for some time. Keep a group where one guest meets all others. How many must be left out?
time: 2
memory: 256
samples: 2
notes:
  - Keep everybody but the last guest. Then the second guest, who stays from 3 to 9, meets the first and the third one.
  - No two guests meet, so only a single guest can be kept.
hints:
  - Choose the guest who meets all others. Which guests must be left out then?
  - It is easier to count the guests who do not meet the chosen one. They either left too early or came too late. Can a guest be in both groups?
  - You need two counts for each guest. How many others left before this guest came? How many came after this guest left? Sort all times of leaving and all times of coming, each in its own list.
quiz:
  options: [greedy, two-pointers, fenwick-trees]
  tell: >-
    For each item, you need to know how many values lie below or above a border. In a sorted list, this takes only a few steps.
thinking:
  limits: >-
    There are up to 200,000 guests. Comparing all pairs takes 20,000,000,000 steps, which is too slow. Two counts for each guest, with a few steps each, are fine.
  slow: >-
    For each guest, go through all others and count the ones who do not meet.
  pattern: >-
    Two stays do not overlap only if one ends before the other one begins. So each side can be counted on its own, and only one number of each stay matters.
  build: >-
    Make a sorted list of all times of coming and another one of all times of leaving. For each guest, count the times of leaving that are smaller than their time of coming. Then count the times of coming that are larger than their time of leaving. The sum is the number of guests to leave out. Take the smallest sum.
  corners: >-
    If one guest leaves in the very minute when another one comes, they meet. Several guests can have the same times. With one guest, nobody must be left out. The guest who meets everybody does not count as too early or too late for themselves.
complexity:
  time: O(n × log(n))
  space: O(n)
  why: Sorting takes this time, and each guest needs two searches in a sorted list.
method:
  name: Count what does not overlap
  spot:
    - Time ranges or intervals
    - One range is compared with all others
    - Only the number matters
  steps:
    - Fix one range.
    - Count the ranges that end before it.
    - Count the ranges that begin after it.
    - Use one sorted list for each count.
  why: >-
    In each allowed group, there is a guest who meets all others. If this guest is fixed, all guests who do not meet them must go, and all others can stay. So the best group for this guest leaves out exactly the ones who do not meet them. Trying all guests gives the best group of all. Two guests do not meet exactly if one leaves before the other one comes. Nobody can leave before a stay begins and also come after it ends, since each guest comes before leaving. So the two counts never count the same guest, and the sum is right.
ways:
  - name: Compare all pairs
    time: O(n²)
    note: Simple, and good for testing.
  - name: Two sorted lists with halving
    time: O(n × log(n))
    note: Two searches for each guest.
  - name: Two sorted lists with moving marks
    time: O(n × log(n))
    note: Go through the guests in sorted order, and the border in the other list only moves forward. This saves the searches, but sorting is still needed.
tips:
  - For ranges, count the ones that do not overlap. There are only two simple cases.
  - Two sorted lists, one with the beginnings and one with the ends, answer many questions about ranges.
  - Decide early if touching counts as meeting. Then choose between "smaller" and "at most" for the search.
twists:
  - change: Every two guests in the group must meet.
    then: Then all of them are there at the same moment. Find the moment with the most guests.
  - change: No two guests in the group may meet.
    then: Sort by the time of leaving, and always take the next guest who comes late enough.
  - change: The guests come and go while the questions are asked.
    then: Keep both lists in Fenwick trees over the sorted times.
practice:
  name: The Treasure of The Segments
  url: https://codeforces.com/problemset/problem/1462/F
bug:
  hints:
    - In the samples, no guest comes in the same minute when another one leaves.
    - Try three guests who stay from 1 to 5, from 5 to 9 and from 9 to 12. Whom does the second one meet?
  broken: 'const early = countBelow(leaving, from + 1)'
  fixed: 'const early = countBelow(leaving, from)'
  why: A guest who leaves in the minute when another one comes still meets them. The broken line counts this guest as too early.
---
On one day, `n` guests come to a café. Each guest comes in the minute `a` and leaves in the minute `b`. Two guests meet if there is a minute when both of them are there. The minutes `a` and `b` count too.

You want to invite some of them again. In the new group, there must be at least one guest who met all other guests of the group. The others do not have to know each other.

How many guests must be left out at least?

## Input

The first line has `n`. Each of the next `n` lines has `a` and `b` for one guest.

## Output

Print the smallest number of guests who must be left out.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ a ≤ b ≤ 1,000,000,000`
