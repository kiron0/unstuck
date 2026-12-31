---
title: Equal fans in the row
level: medium
topic: prefix-sums
added: 2026-12-31T07:20:00+06:00
summary: Red and blue fans sit in one long row. Find the longest stretch with as many red ones as blue ones.
time: 1
memory: 256
samples: 2
notes:
  - The first six fans are three red and three blue ones. The stretch from 2 to 7 is just as long, but it begins later.
  - There are only blue fans.
hints:
  - Give each red fan a plus and each blue fan a minus. What is special about the stretches that you look for?
  - Their sum is 0. Walk along the row and keep a running total. When do two places have a stretch with the sum 0 between them?
  - Exactly if the total is the same at both places. So for each total, remember where it appeared for the first time. If it appears again, the stretch between is a candidate.
quiz:
  options: [two-pointers, hashing, dynamic-programming]
  tell: >-
    Two amounts must be equal in a stretch. If you take their difference, this becomes a question about running totals.
thinking:
  limits: >-
    There are up to 200,000 fans, so about 20,000,000,000 stretches. A window that grows and shrinks does not work here, because a longer stretch can be good again after a bad one. One walk with a good memory is enough.
  slow: >-
    Start at each place, go to the right and count both colours. Remember the longest stretch with equal counts. This is fine for about 5,000 fans.
  pattern: >-
    The running total goes one up or one down with each fan. If it comes back to a value, all ups and downs in between have cancelled out.
  build: >-
    Start with the total 0 at place 0. For each fan, change the total. If this total is new, write down the place. If it was there before, the stretch from the place after the first time until now has equal colours. Compare its length with the best one so far, and replace it only if the new one is longer.
  corners: >-
    A stretch can begin with the very first fan, so the total 0 must be known from the start. Never replace the first place of a total, because an earlier start gives a longer stretch. If there is only one colour, print two zeros. With several longest stretches, the one that begins first is wanted.
complexity:
  time: O(n)
  space: O(n)
  why: There is one step for each fan. The total can take at most 2 × n + 1 different values.
method:
  name: First place of each running total
  spot:
    - Two kinds must appear equally often
    - The longest stretch is wanted
    - A window does not know when to stop
  steps:
    - Turn both kinds into plus 1 and minus 1.
    - Keep a running total.
    - Remember where each total appeared first.
    - Compare when a total comes back.
  why: >-
    The sum of a stretch is the total at its end minus the total before its start. So the sum is 0 exactly if both totals are equal. For a fixed end, the longest good stretch begins right after the earliest place with this total, and this is the one that you stored. As every place is tried as the end, the longest stretch of all is found. If two stretches are equally long, the one that ends earlier also begins earlier, so keeping the first one is right.
ways:
  - name: All stretches
    time: O(n²)
    note: Count while you go to the right. Good for testing.
  - name: Sort the places by their totals
    time: O(n log n)
    note: Equal totals then stand together, and you compare the first and the last one.
  - name: First place of each total
    time: O(n)
    note: A list of 2 × n + 1 places works as well as a map.
tips:
  - If two amounts must be equal, look at their difference. If one must be twice the other, use plus 2 and minus 1.
  - For the longest stretch, store the first place. For the shortest, store the last one. For the number of stretches, store a count.
  - Draw the total as a mountain line. Good stretches are places at the same height.
twists:
  - change: There must be more red fans than blue ones.
    then: Look for the first place with a total that is smaller by one. All smaller totals appear even later.
  - change: There are three colours, and all must appear equally often.
    then: Use two differences together as the key, red minus blue and blue minus green.
  - change: Count all good stretches.
    then: Store how often each total appeared, and add this count each time.
practice:
  name: Contiguous Array
  url: https://leetcode.com/problems/contiguous-array/
bug:
  hints:
    - In the samples, each total that matters comes back in such a way that its last place is good enough.
    - Take RBRB. Where is the total 0? Which of these places should the program remember?
  broken: 'first.set(total, i)'
  fixed: 'first.set(total, start)'
  why: The broken line always replaces the stored place with the newest one. Then the stretch only reaches back to the last time the total was there, and not to the first time.
---
In a stadium, one very long row is full. Every fan in it wears a red or a blue shirt.

A reporter wants to take a photo of a stretch of this row, so all fans in the photo sit next to each other. To be fair, there must be as many red fans as blue fans in it. The photo should show as many people as possible.

## Input

The first line has the row as one word. The letter `R` is a red fan and `B` is a blue fan.

## Output

Print how many fans are in the longest fair stretch, and the place of the first fan in it. The places are counted from 1. If there are several longest stretches, take the one that begins first. If there is no fair stretch, print `0 0`.

## Limits

- there are from `1` to `200,000` fans
