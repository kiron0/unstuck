---
title: Sunflowers with the same gap
level: easy
topic: hashing
added: 2027-01-01T03:20:00+06:00
summary: Count the pairs of sunflowers whose heights differ by exactly k. Be careful if k is 0.
time: 2
memory: 256
samples: 2
notes:
  - The pairs are 4 and 7, 7 and 10, and 7 and 4 with the second flower of height 4. So there are three.
  - No two flowers have a difference of 5.
hints:
  - Take one flower with height h. Which heights can its partner have?
  - Only h - k and h + k are possible. How can you find out at once how many flowers have this height?
  - Walk through the flowers, and keep a map with the number of flowers of each height so far. For each flower, add the counts of h - k and h + k, and then add the flower to the map. If k is 0, both heights are the same, so count only one of them.
quiz:
  options: [two-pointers, prefix-sums, binary-search]
  tell: >-
    If one item of a pair is fixed, the value of the other one is known exactly. Then you do not search, you just look up how often this value was there.
thinking:
  limits: >-
    There are up to 200,000 flowers, so about 20,000,000,000 pairs. The heights go up to 1,000,000,000, so a table over all heights is too large, but a map only stores the heights that exist.
  slow: >-
    Compare each flower with all flowers after it.
  pattern: >-
    The rule is an exact equation. For a given flower, it leaves only two possible heights for the partner. A question like "how many had this value so far?" is what a map is made for.
  build: >-
    Start with an empty map and the count 0. For each flower with height h, add the number of earlier flowers with height h - k. If k is not 0, also add the number with height h + k. Then raise the count for h in the map by 1.
  corners: >-
    If k is 0, you look for equal flowers, and h - k and h + k are the same height. Without a special case, each pair is counted twice. The result can be nearly 20,000,000,000, so it does not fit into 32 bits.
complexity:
  time: O(n)
  space: O(n)
  why: Each flower needs two look-ups and one change in the map.
method:
  name: Look up the partner among the earlier ones
  spot:
    - Count pairs with an exact difference or sum
    - One item decides the value of the other one
    - The order of the two does not matter
  steps:
    - Write down which value the partner must have.
    - Look up how often it appeared so far.
    - Add the item to the map only after that.
    - Check if two possible partners can be the same.
  why: >-
    Take any valid pair. One of its flowers comes later in the row. When the walk gets to this one, the other one is already in the map. Its height is h - k or h + k, so it is counted now. When the walk was at the earlier flower, the later one was not in the map yet. So each pair is counted exactly once. If k is 0, the two look-ups ask for the same height, and one of them is left out. So this is still true.
ways:
  - name: All pairs
    time: O(n²)
    note: Two loops. Good for testing.
  - name: Sort and walk
    time: O(n × log n)
    note: After sorting, two pointers with a distance of k find all partners. Equal heights need some care.
  - name: Count first
    time: O(n)
    note: Count all heights, and multiply the counts of h and h + k. For k = 0, a height with c flowers has c × (c - 1) / 2 pairs.
  - name: Map in one walk
    time: O(n)
    note: It even works if the flowers arrive one by one.
tips:
  - When a rule has a number in it, test the case 0. It often makes two different things equal.
  - If you look first and add afterwards, an item can never be its own partner.
  - Look only at the earlier items, and each pair is counted once without any division by 2.
twists:
  - change: The difference must be at most k.
    then: Now many heights are allowed, and a map does not help. Sort the flowers and use two pointers.
  - change: The two flowers may be at most d places apart.
    then: Remove a flower from the map when it is too far behind. The map then holds only a window.
  - change: You want the pairs in which the later flower is exactly k taller.
    then: Look up only h - k, and never h + k. The case k = 0 needs no special rule then.
practice:
  name: Count Number of Pairs With Absolute Difference K
  url: https://leetcode.com/problems/count-number-of-pairs-with-absolute-difference-k/
bug:
  hints:
    - In the samples, k is larger than 0.
    - There are two flowers with the same height, and k is 0. How many pairs are there, and how many does the code count?
  broken: 'pairs += seen.get(height + gap) ?? 0'
  fixed: 'if (gap > 0) pairs += seen.get(height + gap) ?? 0'
  why: If the gap is 0, both look-ups ask for the same height. The broken line then counts each pair twice.
---
A photographer visits a field with `n` sunflowers and has measured the height of each one.

For a new picture, the photographer wants two sunflowers with a height difference of exactly `k`. If `k` is `0`, both must have the same height. It does not matter which one of the two is taller or where they stand.

How many pairs of sunflowers can the photographer choose?

## Input

The first line has `n` and `k`. The second line has `n` numbers, the heights of the sunflowers.

## Output

Print the number of pairs. Two sunflowers in the other order are the same pair.

## Limits

- `1 ≤ n ≤ 200,000`
- `0 ≤ k ≤ 1,000,000,000`
- each height is from `0` to `1,000,000,000`
