---
title: Weekend trips
level: medium
topic: binary-search
added: 2026-12-28T22:27:00+06:00
summary: Every train can be combined with every hotel. Find the price of the k-th cheapest trip without listing them all.
time: 2
memory: 256
samples: 2
notes:
  - The six trips cost 15, 25, 35, 35, 45 and 55. The fourth one costs 35.
  - All four trips cost the same, and each of them has its own place in the list.
hints:
  - There can be ten billion trips, so you cannot list them. If someone names a price, can you say how many trips cost at most that much?
  - The higher the price, the more trips fit. So search for the price, not for the trip.
  - Sort both lists. To count for one price, go through the trains from cheap to expensive. The number of hotels that still fit only gets smaller, so one finger moves in one direction.
quiz:
  options: [heaps, two-pointers, greedy]
  tell: >-
    You want the k-th smallest value of a huge set that you cannot write down. But for any value, you can quickly count how many are not larger. When counting is easy and listing is not, search for the value.
thinking:
  limits: >-
    100,000 trains and 100,000 hotels make 10 billion trips. Sorting both lists is cheap. Going through both lists 30 times is cheap as well.
  slow: >-
    Write down all prices, sort them and take the k-th. The sums of one train are already in order once the hotels are sorted, but this plan throws that order away and sorts again.
  pattern: >-
    Ask the question the other way round. Not "which price has place k?", but "which place does this price have?". The second question only needs a count. And the count never falls when the price rises, so you can halve the range of prices each time.
  build: >-
    Begin with the cheapest and the most expensive trip as the borders. For the price in the middle, count the trips that cost at most that much. If there are at least `k`, the answer is not higher. If there are fewer, it is higher. The first price with at least `k` trips is the answer.
  corners: >-
    The answer is always the price of a real trip, because the count only grows at such prices. Trips with the same price count one by one. The count can reach 10 billion. And the sum of both borders can be 4 billion, which is too much for 32 bits.
complexity:
  time: O(n log n + m log m + (n + m) log P)
  space: O(n + m)
  why: Two sorts, then about 31 counts. P is the range of prices.
method:
  name: Search the value, count the place
  spot:
    - You want the k-th smallest of very many values
    - The values come from combinations, so you cannot list them
    - Counting the values up to a border is fast
  steps:
    - Find a lowest and a highest possible value.
    - Write a function that counts how many values are at most `x`.
    - Halve the range. With at least `k` values up to the middle, keep the lower half with the middle. Otherwise, keep the upper half.
    - The value that is left is the answer.
  why: >-
    Let `x` be the first value with a count of at least `k`. One below it, the count is still smaller than `k`. So at least one combination has exactly the value `x`, and it stands at place `k` in the sorted list. The search keeps this `x` between its borders at all times, because the count never falls.
ways:
  - name: List all and sort
    time: O(n × m log(n × m))
    note: Up to about 1,000 trains and hotels.
  - name: Take the cheapest trip out of a heap, `k` times
    time: O(k log n)
    note: Good for a small `k`, and it also gives you the trips.
  - name: Search the value
    time: O((n + m) log P)
    note: Does not depend on `k` at all.
tips:
  - Write the count first and test it alone, with a value below all others and one above.
  - Use "at least `k`" and never "exactly `k`". With equal values, no border may have a count of exactly `k`.
  - In JavaScript, `>> 1` works with 32 bits. For large borders, divide by 2 and round down.
twists:
  - change: The k-th most expensive trip
    then: It has the place `n × m + 1 - k` from below.
  - change: The k-th smallest difference between two values of one list
    then: The same search. Count with two fingers on the sorted list.
  - change: The k-th smallest product, with negative numbers
    then: The search stays, but the count needs separate cases for the signs.
practice:
  name: Kth Smallest Element in a Sorted Matrix
  url: https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/description/
bug:
  hints:
    - The prices in the samples are small. Try prices close to a billion.
    - The two borders are added first. How large can that sum get, and what does `>>` do with it?
  broken: const middle = (low + high) >> 1
  fixed: const middle = Math.floor((low + high) / 2)
  why: The operator `>>` turns its number into 32 bits first. A sum above about 2.1 billion becomes negative, so the middle lies outside the range and the search never ends.
---
A travel agency sells weekend trips. A trip is one of `n` trains together with one of `m` hotels, and its price is the sum of both.

The agency makes a list of all possible trips, sorted from cheap to expensive. Trips with the same price stand next to each other, and each one takes a place of its own.

Find the price of the trip at place `k`.

## Input

The first line has `n`, `m` and `k`. The second line has the price of each train. The third line has the price of each hotel. The prices are in no particular order.

## Output

Print the price of the trip at place `k`.

## Limits

- `1 ≤ n, m ≤ 100,000`
- `1 ≤ k ≤ n × m`
- Every price is between `1` and `1,000,000,000`
