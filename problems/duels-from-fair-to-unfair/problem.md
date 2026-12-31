---
title: Duels from fair to unfair
level: hard
topic: binary-search
added: 2026-12-31T23:22:00+06:00
summary: Each two rowers could race. If you sort all races by the difference in strength, how large is the k-th one?
time: 3
memory: 256
samples: 2
notes:
  - The differences of all pairs in order are 0, 2, 2, 3, 3, 4, 5, 7, 7 and 9. The second one is 2.
  - All rowers are equally strong, so each difference is 0.
hints:
  - You cannot write down all differences. But can you quickly count how many pairs have a difference of at most 5?
  - Sort the rowers. For each rower, the partners with a smaller or equal strength and a difference of at most 5 stand directly before this rower. How does the start of this group move when you go to the next rower?
  - Guess a difference d, and count the pairs up to d with two pointers. If there are at least k, the answer is d or less. Otherwise it is more. Halve the range until one value is left.
quiz:
  options: [two-pointers, heaps, fenwick-trees]
  tell: >-
    The k-th value of a list that is much too long to write down. But for a guessed value, you can count quickly how many are not larger.
thinking:
  limits: >-
    There are up to 100,000 rowers, so nearly 5,000,000,000 pairs. You cannot store them. The answer is from 0 to 1,000,000,000, so about 30 guesses are enough, and each count is one walk over the sorted rowers.
  slow: >-
    Compute all differences, sort them, and take the k-th one. This works for about 2,000 rowers.
  pattern: >-
    If you allow a larger difference, the number of pairs can only grow. So there is a first difference for which the number reaches k. This is exactly the k-th smallest difference, and you can find such a border by halving.
  build: >-
    Sort the strengths. Set the range from 0 to the largest possible difference. For the middle value d, walk with the right pointer through all rowers. Move the left pointer forward while the difference is above d. All rowers between the two pointers are good partners, so add their number. If the total is at least k, the upper end becomes d. Otherwise the lower end becomes d plus 1.
  corners: >-
    Equal strengths give the difference 0, and 0 can be the answer. The number of pairs does not fit into 32 bits. The final value is always a real difference, because the count only changes at real differences.
complexity:
  time: O(n × log n + n × log s)
  space: O(1)
  why: Sorting comes once. For a largest strength s, there are about log s guesses, and both pointers walk through the row once for each guess.
method:
  name: Guess the value, count the smaller ones
  spot:
    - The k-th smallest of very many pairs
    - Pairs up to a value are easy to count
    - A larger value never means fewer pairs
  steps:
    - Sort the items.
    - Guess a value in the middle of the range.
    - Count the pairs up to this value with two pointers.
    - Keep the half in which the count reaches k.
  why: >-
    Let the answer be the k-th value in the sorted list of differences. For each guess from the answer upwards, at least k pairs are counted, because the first k values are all at most the answer. For each smaller guess, fewer than k pairs are counted, or else the k-th value would be smaller. So the test says no below the answer, and yes from there on, and halving finds the border. The count is right because the strengths are sorted. For a fixed right rower, the good partners before this rower form one group without gaps. When the right pointer moves on, the differences to all rowers before it can only grow, so the left pointer never has to go back.
ways:
  - name: Sort all differences
    time: O(n² × log n)
    note: Easy, but it needs too much memory. Good for testing.
  - name: Heap of neighbours
    time: O((n + k) × log n)
    note: Start with the pairs of neighbours in sorted order, and always replace the smallest pair by a wider one. This is good for a small k.
  - name: Halve and count
    time: O(n × log s)
    note: The size of k does not matter at all.
tips:
  - For "the k-th smallest of all pairs", first ask how to count the pairs up to a given value.
  - Search for the first value with a count of at least k. Then you do not have to think about ties.
  - Count with whole groups and not pair by pair. If the group from left to right is good, add right minus left.
twists:
  - change: You want the k-th largest difference.
    then: There are n × (n - 1) / 2 pairs. Turn the k-th largest into a k-th smallest one.
  - change: You want the k-th smallest sum of two strengths.
    then: The search is the same. In the count, one pointer goes up and the other one goes down.
  - change: You want to know the sum of the k smallest differences.
    then: Find the k-th value first. Then add up all smaller differences with running totals, and fill up with copies of the k-th value.
practice:
  name: Find K-th Smallest Pair Distance
  url: https://leetcode.com/problems/find-k-th-smallest-pair-distance/
bug:
  hints:
    - In both samples, more than k pairs have a difference that is not larger than the answer.
    - The strengths are 1, 5 and 20, and k is 1. How many pairs have a difference of at most 4? Is 4 good enough?
  broken: 'if (count(middle) > k) high = middle'
  fixed: 'if (count(middle) >= k) high = middle'
  why: If exactly k pairs are not above the guess, the k-th one is among them. The broken line asks for one pair too many and can end at the next larger difference.
---
A rowing club has `n` rowers, and the strength of each of them is known. For the summer festival, two of them will race against each other.

A race is exciting if both rowers are about equally strong. So the club writes a list with all possible pairs. The first pair has the smallest difference in strength, and the last pair has the largest one.

The first `k - 1` pairs do not want to race. How large is the difference of the pair in place `k`?

## Input

The first line has `n` and `k`. The second line has `n` numbers, the strengths of the rowers.

## Output

Print the difference of the pair in place `k` of the list.

## Limits

- `2 ≤ n ≤ 100,000`
- `1 ≤ k ≤ n × (n - 1) / 2`
- each strength is from `0` to `1,000,000,000`
