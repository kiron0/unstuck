---
title: One number for the whole team
level: hard
topic: bits
added: 2027-01-02T13:14:00+06:00
summary: Choose one number up to k. Each player gets the XOR with their own number. What is the best sum?
time: 1
memory: 256
samples: 2
notes:
  - Take 5, the largest allowed number. The players get 1 XOR 5 = 4, 2 XOR 5 = 7 and 8 XOR 5 = 13. Together, this is 24.
  - Only 0 is allowed, so each player gets their own number.
hints:
  - Write all numbers in binary. For one place, how much do all players get together if the digit of your number is 0? And if it is 1?
  - Without the limit k, each place could choose for itself. Why is it not always best to take a 1 at a high place, even if it is allowed and brings more at this place?
  - Go from the highest place to the lowest one. At some place, your number can become smaller than k for good. What is then true for all lower places?
quiz:
  options: [dynamic-programming, greedy, tries]
  tell: >-
    XOR works on each binary digit alone. So count the ones at each place, and decide digit by digit.
thinking:
  limits: >-
    The limit k can be 10,000,000,000, so trying all numbers is hopeless. But such a number has only 34 binary digits. And for each place, only the number of ones is important.
  slow: >-
    Try each number from 0 to k, and add up all XOR results.
  pattern: >-
    Each place gives points without looking at the other places. Only the limit k joins them, and this needs just one yes or no.
  build: >-
    For each place, count how many players have a 1 there. If your digit is 1, all players with a 0 get the value of this place, and if it is 0, all players with a 1 get it. Now walk from the highest place to the lowest one with two sums. The first sum is for the number that has been equal to k so far. The second one is the best sum for all numbers that are already smaller than k. A smaller number may take the better digit. And if k has a 1 at this place, the equal number can become smaller by taking a 0. At the end, take the larger sum.
  corners: >-
    The number k itself is allowed. If k is 0, there is no choice. Start at a place that is high enough for the players and not only for k. The places are higher than 32, so some languages need other operations than the usual ones for bits.
complexity:
  time: O(n × log(k))
  space: O(1)
  why: All players are read once for each of the 34 places.
method:
  name: Equal so far, or already smaller
  spot:
    - XOR with one chosen number
    - A sum over many items
    - The chosen number has an upper limit
  steps:
    - Count the ones at each place.
    - Compute the points for both digits.
    - Keep a sum for equal and one for smaller.
    - Take the better one at the end.
  why: >-
    The XOR of two numbers has no carry, so the total is the sum of what each place gives, and this depends only on the digit of your number at this place. Now compare your number with k from the left. Either they are equal everywhere, or there is a first place where they differ. There, k has a 1 and your number has a 0. All lower digits are free then, because the number stays smaller in any case. So at each place, a number is in one of two situations. In the equal situation, there is only one number, so its sum is clear. In the smaller situation, the best digit for each coming place can be chosen alone. Every number from 0 to k follows exactly one of these ways, so the larger sum at the end is the best one.
ways:
  - name: Try all numbers
    time: O(n × k)
    note: Good for testing with a small k.
  - name: Equal or smaller
    time: O(n × log(k))
    note: Two sums are enough.
  - name: Try each place for the first difference
    time: O(n × log(k))
    note: For each 1 in k, copy the digits before it, take a 0 there, and choose the best digits after it. Compare these numbers and k itself.
tips:
  - For sums with XOR, count the ones at each binary place and forget the numbers.
  - An upper limit can be handled with two situations, equal so far and already smaller.
  - A high digit can block many lower ones. Test a greedy rule with small numbers.
twists:
  - change: You want the smallest sum.
    then: Take the smaller value in each choice, and keep everything else.
  - change: Your number must also be at least j.
    then: Then there are four situations, because the number can be equal to j so far, equal to k so far, both or none.
  - change: There is no limit for your number.
    then: Each place takes its better digit alone.
practice:
  name: XXOR
  url: https://atcoder.jp/contests/abc117/tasks/abc117_d
bug:
  hints:
    - In the samples, the largest allowed number is the best one.
    - Try one player with the number 3 and the limit 3. Which number is best? Which one does the broken code use?
  broken: 'smaller = smaller + Math.max(one, zero)'
  fixed: 'smaller = Math.max(smaller + Math.max(one, zero), digit === 1 ? equal + zero : -Infinity)'
  why: The broken line never lets a number become smaller than k. So only k itself is tried.
---
In a game, each of the `n` players of a team has a card with a number. You choose one number `x` for the whole team, and it must be from 0 to `k`.

Then each player gets points. A player with the number `a` gets `a XOR x` points. To find this value, write both numbers in binary. The result has a 1 at each place where the two digits are different, and a 0 where they are the same. For example, `6 XOR 3` is 5, because `110` and `011` give `101`.

How many points can the team get together at most?

## Input

The first line has `n` and `k`. The second line has the `n` numbers of the players.

## Output

Print the largest possible sum of points.

## Limits

- `1 ≤ n ≤ 100,000`
- `0 ≤ k ≤ 10,000,000,000`
- the numbers of the players are from `0` to `10,000,000,000`
