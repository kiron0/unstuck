---
title: Balanced loads
level: easy
topic: hashing
added: 2026-12-28T15:00:00+06:00
summary: A crane lifts two crates at a time. Count the pairs whose tilt adds up to a multiple of k.
time: 2
memory: 256
samples: 2
notes:
  - The pairs are 3 with 7, and 7 with 8.
  - Every sum is a multiple of 1, so all six pairs count.
hints:
  - Do you need the exact tilt of a crate, or only something smaller about it?
  - Two tilts add up to a multiple of `k` exactly when their remainders do. Only the remainder matters.
  - Go through the crates once. For each one, ask how many earlier crates have the remainder that completes it, then add it to the counts. Watch what your language does with `%` on negative numbers.
quiz:
  options: [two-pointers, greedy, dynamic-programming]
  tell: >-
    You count pairs, and each item needs one exact partner. A hash map finds how many partners came before in one step.
thinking:
  limits: >-
    200,000 crates make 20 billion pairs. You cannot look at pairs one by one, so each crate has to find all its partners at once.
  slow: >-
    Two loops over all pairs. For each crate, the inner loop asks every other crate the same question: do you complete me? A lookup table can answer that without asking.
  pattern: >-
    Adding `k` to a tilt never changes an answer. So a tilt carries only one useful fact, its remainder. A crate with remainder `r` needs a partner with remainder `k - r`.
  build: >-
    Walk through the crates once with a count for each remainder. Look up the partner before you add the current crate. Each pair is then counted once, at its second crate.
  corners: >-
    A remainder of `0` needs a partner with `0`, not `k`, so write `(k - r) % k`. In C++ and TypeScript, `-3 % 5` is `-3`, and you want `2`. When a problem mentions negative numbers next to "multiple of", it is testing this.
complexity:
  time: O(n)
  space: O(n)
  why: One lookup and one insert per crate in a hash map.
method:
  name: Count the partners seen before
  spot:
    - You count pairs, and each item needs one exact partner
    - Adding a multiple of `k` changes nothing
    - The order inside a pair does not matter
  steps:
    - Reduce each item to the only part that matters, here its remainder from `0` to `k - 1`.
    - 'Work out what the partner has to look like: `(k - r) % k`.'
    - For each item, add the number of partners seen so far.
    - Only then record the item itself.
  why: >-
    Take any good pair. When the loop reaches its second crate, the first one is already in the map, so the pair is counted. When the loop was at the first crate, the second one was not there yet. So each pair counts exactly once.
ways:
  - name: Test every pair
    time: O(n²)
    note: Up to about 10,000 crates in the time limit.
  - name: Sort the remainders, then walk in from both ends
    time: O(n log n)
    note: Needs no map, but groups of equal remainders need care.
  - name: A map of remainders
    time: O(n)
    note: One pass, and the shortest code.
tips:
  - Learn `((x % k) + k) % k` by heart. It is right for negative numbers in every language.
  - An array is faster than a map, but only when `k` is small. Here `k` goes up to a billion.
  - Estimate the largest answer before you choose a type. 200,000 equal crates already make 20 billion pairs.
twists:
  - change: The difference must be a multiple of `k`
    then: Then both remainders have to be equal. A group of `c` equal remainders gives `c × (c - 1) / 2` pairs.
  - change: Neighbouring crates whose sum is a multiple of `k`
    then: Use the remainders of the running total. A stretch fits when the total has the same remainder before and after it.
  - change: Three crates at a time
    then: For a small `k`, count each remainder first, then loop over two remainders and work out the third.
practice:
  name: Delete Two Elements
  url: https://codeforces.com/problemset/problem/1598/C
  rating: 1200
bug:
  hints:
    - The samples have no negative tilts. The limits allow them.
    - What does `-3 % 5` give in TypeScript?
  broken: const r = tilt % k
  fixed: const r = ((tilt % k) + k) % k
  why: For a negative tilt, `%` returns a negative remainder. It lands under a key that no partner ever looks for. Adding `k` and taking the remainder again moves it into the range from `0` to `k - 1`.
---
A port crane lifts exactly two crates at a time. Each crate pulls the crane to one side, and its tilt is written on the label. A negative tilt pulls left and a positive tilt pulls right.

The crane is steady when the two tilts add up to a multiple of `k`. Zero and negative multiples are fine too. Count the pairs of crates that keep it steady.

## Input

The first line has `n` and `k`. The second line has the `n` tilts.

## Output

Print the number of pairs.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ k ≤ 1,000,000,000`
- Every tilt is between `-1,000,000,000` and `1,000,000,000`
