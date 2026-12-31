---
title: Bright enough stretches
level: hard
topic: tries
added: 2026-12-31T08:20:00+06:00
summary: Each switch in a row turns some stage lamps on or off. How many stretches of switches make the stage bright enough?
time: 2
memory: 512
samples: 2
notes:
  - The switch 5 alone gives 5, the last two together give 7, and all three give 6. The other stretches give 1, 2 and 3.
  - The switch 5 alone gives 5, and both together give 4. The switch 1 alone is too dark.
hints:
  - The brightness of a stretch is the XOR of its numbers. How do you get it quickly for any stretch?
  - It is the XOR from the beginning until the end of the stretch, combined with the XOR until the place before it. So you look for pairs of such values whose XOR is at least k. How do you count all partners for one value at once?
  - Compare from the highest binary digit. As long as the result has the same digits as k, nothing is decided. At the first digit where the result has a 1 and k has a 0, it is larger, no matter what follows. So keep all earlier values in a tree of digits, with a count in each branch.
quiz:
  options: [bits, hashing, prefix-sums]
  tell: >-
    You compare XOR values with a limit, digit by digit from the top. All values with the same beginning can be handled together.
thinking:
  limits: >-
    There are up to 100,000 switches, so about 5,000,000,000 stretches. For each value, you want to count all its partners in about 30 steps, one for each binary digit.
  slow: >-
    Go through all stretches with a running XOR, and count those that are at least k. This is fine for about 5,000 switches.
  pattern: >-
    Two numbers are compared at the first digit where they differ. So all partners that make the result larger at this digit form one complete branch of the tree, and only its size matters.
  build: >-
    Walk along the row and keep the XOR from the beginning. Put the value 0 into the tree first. For each new value, go down the tree from the highest digit. If k has a 0 at this digit, all partners that would give a 1 are good, so add the count of that branch, and go on into the other one. If k has a 1, only partners that give a 1 are still possible, so go there. At the end, the partners that give exactly k are left, and they count too. Then put the new value into the tree.
  corners: >-
    A stretch can begin with the first switch, so the 0 for the empty beginning is needed. The brightness may be exactly k. If a branch does not exist, its count is 0, and going on from there must be safe. The result does not fit into 32 bits.
complexity:
  time: O(n × b)
  space: O(n × b)
  why: Here b is the number of binary digits, which is 30. Each value takes one walk for counting and one for adding.
method:
  name: Tree of digits with counts
  spot:
    - XOR of pairs is compared with a limit
    - The number of pairs is wanted
    - Values have few binary digits
  steps:
    - Turn stretches into pairs of beginnings.
    - Go down from the highest digit.
    - Add whole branches that are surely larger.
    - Count exact matches at the end.
  why: >-
    Take one value and all its partners in the tree. The XOR of the pair is at least k if it is equal to k, or if there is a first digit where they differ and the pair has the 1 there. On the way down, all partners in the current branch give exactly the digits of k so far. At a digit where k has a 0, the partners with a 1 in the result differ here for the first time, and they are larger. They are one branch, so its count is added once. At a digit where k has a 1, partners with a 0 in the result are smaller and can be left out. So each good partner is counted at exactly one digit, or at the end if it gives k.
ways:
  - name: All stretches
    time: O(n²)
    note: A running XOR for each start. Good for testing.
  - name: One map for each digit
    time: O(n × b)
    note: For each 0 in k, cut off all lower digits and count pairs with a fixed XOR in a map. No tree is needed.
  - name: Tree of digits with counts
    time: O(n × b)
    note: Also works when values are added and removed while questions come.
tips:
  - To compare with a limit, think of the first digit that differs. This works for numbers, for words and for XOR.
  - Let the place 0 stand for a missing branch, with the count 0 and both ways leading back to 0. Then no extra checks are needed.
  - To count results between two limits, count those of at least the lower one, and subtract those above the upper one.
twists:
  - change: You want the k-th largest XOR of two values.
    then: Search the limit digit by digit, and count the pairs for each guess.
  - change: Each stretch can have at most m switches.
    then: Remove old values from the tree by lowering the counts on their way.
  - change: The sum of the numbers must be at least k, and not the XOR.
    then: Sort the running totals and count pairs in a Fenwick tree. A tree of digits does not help, because of the carries.
practice:
  name: Beautiful Subarrays
  url: https://codeforces.com/problemset/problem/665/E
bug:
  hints:
    - In the samples, no stretch has exactly the brightness k.
    - One switch with the number 6 and the limit 6. Is this bright enough?
  broken: 'return good'
  fixed: 'return good + count[at]'
  why: The broken line only counts partners that give more than k. After the last digit, the partners that give exactly k are still in the current branch, and they are bright enough too.
---
A theatre has 30 stage lamps. The first lamp has the brightness 1, the next one 2, then 4, 8 and so on, each one twice as bright as the one before.

There are `n` switches in a row. Each switch has a number. Written as a sum of different lamps, this number tells which lamps the switch belongs to. If you press the switch, exactly these lamps change from off to on or from on to off.

You choose a stretch of neighbouring switches and press each one once. At the start, all lamps are off. The brightness of the stage is the sum of all lamps that are on at the end.

How many stretches give a brightness of at least `k`?

## Input

The first line has `n` and `k`. The second line has the `n` numbers of the switches.

## Output

Print the number of stretches.

## Limits

- `1 ≤ n ≤ 100,000`
- `1 ≤ k ≤ 1,000,000,000`
- each number is from `0` to `1,000,000,000`
