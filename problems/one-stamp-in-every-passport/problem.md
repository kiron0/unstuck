---
title: One stamp in every passport
level: easy
topic: bits
added: 2027-01-01T23:10:00+06:00
summary: The stamps in each passport are packed into one number. Find the largest group with a stamp in common.
time: 1
memory: 256
samples: 2
notes:
  - In binary, the numbers are 101, 110, 011 and 100. The stamp with the value 4 is in the first, the second and the last passport. The other two stamps are in two passports each.
  - The passports have the stamps 1, 2 and none. No stamp is in two of them, so the largest group is one person.
hints:
  - Write the numbers in binary. What does it mean for a group if all numbers have a 1 at the same place?
  - There are 30 countries. Fix one of them. Which is the largest group where everybody has this stamp?
  - Count for each of the 30 places how many numbers have a 1 there. Why is the largest count already the answer?
quiz:
  options: [hashing, greedy, dynamic-programming]
  tell: >-
    Several yes-or-no facts are packed into one number, and a group needs one fact in common. Each binary place can be looked at on its own.
thinking:
  limits: >-
    There are up to 200,000 passports, so trying groups is impossible. But there are only 30 countries. Looking at each country for each passport takes 6,000,000 small steps.
  slow: >-
    Try every group of people, join their numbers with AND, and see if something is left.
  pattern: >-
    It is enough that one stamp is shared. So do not choose the group first. Choose the stamp, and the group follows from it.
  build: >-
    For each country from 0 to 29, count the passports whose number has a 1 at this binary place. To look at place c, shift the number by c places to the right and keep only the last digit. Print the largest count.
  corners: >-
    All passports can be empty, and then the answer is 0. Two people can have exactly the same stamps. All 30 places must be checked, also the highest one. The people in the group may have other stamps too.
complexity:
  time: O(30 × n)
  space: O(1)
  why: Each passport is looked at once for each country.
method:
  name: Count each binary place on its own
  spot:
    - Sets are packed into numbers
    - AND, OR or XOR of many numbers
    - Few binary places, many numbers
  steps:
    - Fix one binary place.
    - Count the numbers with a 1 there.
    - Combine the counts of all places.
  why: >-
    Take any group with a stamp in common. All its members are counted for this stamp, so the group is not larger than this count, and not larger than the largest count. On the other side, all people who are counted for the best stamp form a group that is allowed, because they share this stamp. So the largest count can really be reached, and nothing is better.
ways:
  - name: Try all groups
    time: O(2ⁿ × n)
    note: For about 15 people. Good for testing.
  - name: Start a group with each person
    time: O(30 × n²)
    note: For each person and each of their stamps, count the others with this stamp. The same counting is done again and again.
  - name: Count each country
    time: O(30 × n)
    note: One count for each country is enough.
tips:
  - When a group must share something, choose the shared thing first. The best group is then everybody who has it.
  - To read one binary place, shift the number to the right and use AND with 1.
  - Check how large the numbers can be, and count the binary places that you need. Numbers below 2 to the power of 30 have 30 places.
twists:
  - change: The group must share at least two stamps.
    then: Count pairs of countries. There are only 435 pairs, but this is more work for each passport.
  - change: You want the largest group where no two people share a stamp.
    then: This is much harder. With few countries, a table over sets of countries works.
  - change: Passports come and go, and the answer is asked after each change.
    then: Keep the 30 counts. Each change touches at most 30 of them.
practice:
  name: Largest Combination With Bitwise AND Greater Than Zero
  url: https://leetcode.com/problems/largest-combination-with-bitwise-and-greater-than-zero/
bug:
  hints:
    - In the samples, all numbers are small. Which binary places do they use?
    - Try two people with the number 33554432, which is 2 to the power of 25. What does the broken code print?
  broken: 'const COUNTRIES = 20'
  fixed: 'const COUNTRIES = 30'
  why: The numbers can have 30 binary places. The broken code never looks at the stamps of the last ten countries.
---
There are 30 countries with the numbers `0` to `29`. Each of `n` people has a passport with at most one stamp from each country.

The stamps of a passport are packed into one number. A stamp from country `c` adds `2` to the power of `c`. For example, the stamps from the countries `0` and `2` give `1 + 4 = 5`.

You want to take a photo of a group of people. There must be at least one country whose stamp is in every passport of the group. How many people can be on the photo?

## Input

The first line has `n`. The second line has the `n` numbers of the passports.

## Output

Print the size of the largest group. If no passport has a stamp, print `0`.

## Limits

- `1 ≤ n ≤ 200,000`
- each number is from `0` to `1,073,741,823`, which is `2³⁰ - 1`
