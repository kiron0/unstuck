---
title: Spice shelf
level: medium
topic: bits
added: 2026-12-29T00:23:00+06:00
summary: Pour neighbouring jars together and count how many different mixes you can get.
time: 2
memory: 256
samples: 2
notes:
  - The jars alone give 1, 2 and 4. Two neighbours give 3 and 6, and all three give 7.
  - Both jars are the same, and pouring them together changes nothing.
hints:
  - Fix the last jar of a stretch and make the stretch longer to the left. What can happen to the mix?
  - A spice that is in the mix stays in it. So how often can the mix change, when there are only 20 spices?
  - For each jar, keep the list of all different mixes that end there. The next list comes from this one - add the new jar to each mix, and start with the jar alone.
quiz:
  options: [hashing, two-pointers, segment-trees]
  tell: >-
    Stretches are combined with OR, and bits are only ever added. So for a fixed end, only a few different results exist. That holds for OR, and in the same way for AND.
thinking:
  limits: >-
    100,000 jars make 5 billion stretches. But a mix is a number with only 20 binary digits, so there are about a million mixes at most.
  slow: >-
    Start at each jar, go right, and note each mix. Most of the time, the next jar has no new spice, and you note the same mix again.
  pattern: >-
    Look at all stretches that end at the same jar. From the shortest to the longest, the mix only grows. Each change brings at least one new spice, so there are at most 20 changes, no matter how many jars stand on the left.
  build: >-
    Let `ending` hold the different mixes that end at the last jar, from the shortest stretch to the longest. For a new jar, begin a list with the jar alone. Then combine the jar with each old mix, and add the result if it differs from the one before. Mark every mix in a list of all possible numbers.
  corners: >-
    Equal mixes stand next to each other, so comparing with the last one is enough. A mix that does not change must stay in the list, because the next jar can still change it. A jar can be empty, with the number `0`, and this counts as a mix as well.
complexity:
  time: O(n log m)
  space: O(n + m)
  why: m is the largest number. Each list has at most one mix for each binary digit, plus one.
method:
  name: Few results for each end
  spot:
    - You look at all stretches of a list
    - They are combined with OR, AND or the greatest common divisor
    - The combined value can only move in one direction
  steps:
    - Keep the different values of all stretches that end at the current item.
    - For the next item, start with the item alone.
    - Combine it with every kept value, in the same order.
    - Drop a value if it equals the one before.
  why: >-
    Every longer stretch is a shorter one plus the new item, so the new list is complete. With OR, each value has all bits of the one before and at least one more. There are only 20 bits, so the list never gets longer than 21. All stretches together need only this short list for each end.
ways:
  - name: All stretches
    time: O(n²)
    note: Up to about 20,000 jars.
  - name: Short lists for each end
    time: O(n log m)
    note: A few lines. Also gives you counts and lengths, if you store them.
  - name: Jump to the next change
    time: O(n log m)
    note: For each jar, remember where each bit comes next. Useful when you need positions.
tips:
  - Ask how often a value can change. If it moves in one direction and has few bits, the answer is small.
  - For the greatest common divisor, each change at least halves the value. So the same list works there.
  - Store the first position next to each value if you need the length of a stretch.
twists:
  - change: The shortest stretch with a mix of at least `k`
    then: Store the latest start for each mix in the list, and check the values from the shortest stretch on.
  - change: Use AND in place of OR
    then: The value only loses bits. The code is the same with another sign.
  - change: Use XOR
    then: Bits come and go, so there is no short list. Use prefix values and a set or a trie.
practice:
  name: Bitwise ORs of Subarrays
  url: https://leetcode.com/problems/bitwise-ors-of-subarrays/
bug:
  hints:
    - The samples never have a jar that adds nothing to a bigger mix. Try the jars 6, 2 and 1.
    - A mix does not change with the new jar. Is it still needed later?
  broken: if ((mix | jar) !== mix) next.push(mix | jar)
  fixed: if ((mix | jar) !== next[next.length - 1]) next.push(mix | jar)
  why: The broken line drops every mix that stays the same. But a later jar can still add something to it, and these bigger mixes get lost.
---
`n` jars stand in a row on a shelf. There are 20 spices, and each jar contains some of them. The number on a jar says which: if the binary digit with the value `1`, `2`, `4`, `8` and so on is set, the spice with this number is inside.

You take one or more jars that stand **next to each other** and pour them together. The mix contains every spice that is in at least one of the jars.

Count the different mixes that are possible.

## Input

The first line has `n`. The second line has the `n` numbers on the jars.

## Output

Print the number of different mixes.

## Limits

- `1 ≤ n ≤ 100,000`
- Every number is between `0` and `1,000,000`
