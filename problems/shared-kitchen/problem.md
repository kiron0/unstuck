---
title: Shared kitchen
level: hard
topic: bitmask-dp
added: 2026-12-29T07:18:00+06:00
summary: Each recipe needs some machines of a kitchen. Count the pairs of recipes that can be cooked at the same time.
time: 2
memory: 256
samples: 2
notes:
  - Recipe 1 needs only the first machine and recipe 2 only the third one. Recipe 3 needs the first two. So only the pairs 1 and 2, and 2 and 3, share no machine.
  - All three recipes need the first machine.
hints:
  - Take one recipe. Which machines are still free, and what must be true for the other recipe?
  - The other recipe may only use free machines. So its machines are a part of the free ones. How often do you have to count the recipes inside the same set of free machines?
  - For each set of machines, find the number of recipes that need nothing outside this set. Go through the machines one by one. For each set that has the machine, add the number of the same set without it.
quiz:
  options: [greedy, binary-search, matching]
  tell: >-
    There are only 20 machines, but many recipes. So there are far fewer different sets than pairs, and a table with one entry for each set answers every question.
thinking:
  limits: >-
    200,000 recipes make 20 billion pairs. But with 20 machines, there are only about a million different sets, so a table over all sets fits, and you can go through it 20 times.
  slow: >-
    Compare each pair of recipes. Or go through all parts of the free machines for each recipe, but there can be a million of these parts too.
  pattern: >-
    Two recipes fit together if one of them lies completely in the free machines of the other. So the question is always the same, how many recipes lie inside a given set? The answers of sets that differ in one machine are almost equal. So all of them can be computed together, machine by machine.
  build: >-
    Write each recipe as a number with one bit for each machine, and count how often each number appears. Then for each bit, go through all sets that have it, and add the entry of the set without it. After all bits, each entry counts all recipes inside its set. For each recipe, look up the entry of its free machines and add it up.
  corners: >-
    Each pair is found from both sides, so divide by two. A recipe that needs no machine lies inside its own free machines, so it also finds itself. Subtract these cases before you divide. The number of pairs can be larger than 32 bits. The loop over the bits must be outside, or sets are counted several times.
complexity:
  time: O(k × 2^k + n × k)
  space: O(2^k)
  why: For each of the k machines, all 2^k sets are visited once. Reading the recipes takes n × k steps.
method:
  name: Sums over all subsets
  spot:
    - There are about 20 things that can be used or not
    - You ask how many sets are inside another set
    - The same question comes for many sets
  steps:
    - Count how often each set appears.
    - Take the bits one by one, in an outer loop.
    - For each set with this bit, add the entry without it.
    - Look up the answers.
  why: >-
    After the first few bits, each entry counts the sets that may differ from it only in these bits, and only by leaving things out. For the next bit, a set without it can gain nothing new. A set with it can either keep it or leave it out, and the second case is exactly the entry without this bit. Both groups have no set in common, so adding them is right, and nothing is counted twice.
ways:
  - name: Compare all pairs
    time: O(n²)
    note: Up to about 20,000 recipes.
  - name: For each set, go through all its parts
    time: O(3^k)
    note: With the step `part = (part - 1) & set`. Good up to about 16 machines.
  - name: Machine by machine
    time: O(k × 2^k)
    note: About 20 million simple steps for 20 machines.
tips:
  - The free machines are the full set minus the recipe, or the full set with XOR.
  - Remember the loops as "bit outside, set inside". The other order counts some parts more than once.
  - The same loops with a maximum in place of the sum find the best item inside each set.
twists:
  - change: For each recipe, name one that fits
    then: Store any recipe number for each set in place of the count, and pass it on in the same loops.
  - change: Two recipes together must use every machine
    then: Now you need sets that contain the missing machines. Add the entry with the bit to the one without it.
  - change: The machines have limits, and several recipes run at once
    then: Counting pairs is not enough. Use a table over sets for the best group, or a flow for special cases.
practice:
  name: Compatible Numbers
  url: https://codeforces.com/problemset/problem/165/E
bug:
  hints:
    - In the samples, every recipe needs at least one machine.
    - A salad needs no machine at all. Which recipes does it fit with, going by the table?
  broken: 'return Math.floor(pairs / 2)'
  fixed: 'return (pairs - idle) / 2'
  why: A recipe without machines lies inside its own free machines, so the table counts it together with itself. These cases are no pairs.
---
A shared kitchen has `k` machines, like an oven, a mixer or a grill. There are `n` recipes, and each one needs some of the machines for the whole time. Some recipes need no machine at all.

Two recipes can be cooked at the same time if they do not need the same machine. Count the pairs of different recipes for which this is true. Two recipes with the same needs still count as different.

## Input

The first line has `n` and `k`. Each of the next `n` lines has `k` digits for one recipe. The digit for a machine is `1` if the recipe needs it, and `0` if not.

## Output

Print the number of pairs that can be cooked at the same time.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ k ≤ 20`
