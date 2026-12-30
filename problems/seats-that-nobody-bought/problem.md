---
title: Seats that nobody bought
level: easy
topic: binary-search
added: 2026-12-30T18:30:00+06:00
summary: Some seat numbers are sold already. Find the seat that is number k among all seats that are still free.
time: 1
memory: 256
samples: 2
notes:
  - The free seats are 1, 4, 5, 6, 8, 9 and so on. The second one is 4, the fifth one is 8, and the third one is 5.
  - The seats 1 to 9 are free, so the third free seat is 3. Seat 10 is sold, and this moves all later free seats by one.
hints:
  - Look at one sold seat, for example seat 7, which is the third sold one. How many free seats come before it? You can find this without looking at the other seats.
  - The number of free seats before a sold seat never gets smaller from one sold seat to the next. What does this allow you to do?
  - Find how many sold seats come before the free seat you look for. They are exactly those with fewer than k free seats before them. Then add their number to k.
quiz:
  options: [heaps, number-theory, stacks]
  tell: >-
    The list is sorted, and a number that you can compute from each place only grows. With such an order, you can throw away half of the list with each look.
thinking:
  limits: >-
    There are up to 100,000 sold seats and 100,000 questions, and the numbers go up to a billion. You cannot walk along the seats, and not even along all sold seats for each question.
  slow: >-
    Start at seat 1 and count the free seats until you reach k. One question can take a billion steps.
  pattern: >-
    If nothing were sold, the answer would be k. Each sold seat before the answer moves it one place further. So only the number of these sold seats is missing.
  build: >-
    Before the sold seat with the place i in the list, counted from 0, there are i other sold seats. So there are sold[i] - 1 - i free seats before it. Search for the first sold seat with at least k free seats before it. All sold seats in front of it lie before the answer. If there are c of them, the answer is k + c.
  corners: >-
    The free seat can be before the first sold one or after the last one. If a sold seat has exactly k free seats before it, the answer lies in front of it. Sold seats next to each other have the same number of free seats before them.
complexity:
  time: O(q log n)
  space: O(n)
  why: Each question looks at about 17 places in the list of sold seats.
method:
  name: Count what is missing, then search
  spot:
    - A sorted list with gaps
    - You look for something that is not in the list
    - The numbers are far larger than the list
  steps:
    - Work out how many numbers are missing before each item.
    - Search for the first item with at least k missing ones before it.
    - Count the items in front of it.
    - Add this count to k.
  why: >-
    Let c be the number of sold seats with fewer than k free seats before them. The free seat number k comes after each of these, because fewer than k free seats are in front of them. It comes before all others, because they already have k free seats before them. So exactly c sold seats and k - 1 free seats stand in front of it, and its number is c + k. The count of free seats never falls along the list, so the c seats form the beginning of the list, and halving finds the border.
ways:
  - name: Walk along all seats
    time: O(k) for each question
    note: Only for small numbers, but very good for testing.
  - name: Walk along the sold seats
    time: O(n) for each question
    note: Start with k and add 1 for each sold seat that is not larger than the current number.
  - name: Halve the list of sold seats
    time: O(log n) for each question
    note: Nothing has to be prepared.
tips:
  - "Keep one clear sentence for the search, like this one: everything before from has fewer than k free seats in front."
  - Before you search in the values, ask whether another number that you can compute from the place is also sorted.
  - Test with a sold seat right after the wanted free seat. This is where < and <= give different answers.
twists:
  - change: The questions come in sorted order.
    then: One marker that moves forwards along the sold seats is enough.
  - change: Seats are sold between the questions.
    then: Use a tree of sums over the seats, and walk down to the free seat number k.
  - change: The seats are in rows, and k counts only in one row.
    then: Find the borders of the row in the sold list first, and search between them.
practice:
  name: Kth Missing Positive Number
  url: https://leetcode.com/problems/kth-missing-positive-number/
bug:
  hints:
    - The broken version sometimes gives a seat that is sold.
    - Only seat 5 is sold, and somebody wants the fourth free seat. How many free seats come before seat 5?
  broken: 'if (sold[middle] - middle - 1 <= k) from = middle + 1'
  fixed: 'if (sold[middle] - middle - 1 < k) from = middle + 1'
  why: If a sold seat has exactly k free seats before it, the wanted seat is one of these, so it lies in front of the sold one. The broken line counts this sold seat too, and the answer is one too large.
---
A huge stadium has seats with the numbers 1, 2, 3 and so on. For this task, there is no last seat.

`n` seats are sold already. The other seats are still free. A guest who wants to sit alone says a number `k` and gets the free seat that is number `k` when you count only the free seats from the front.

There are `q` such guests. Each of them only asks and does not buy the seat, so the free seats stay the same. Which seat does each guest get?

## Input

The first line has `n` and `q`. The second line has the numbers of the `n` sold seats in increasing order. The third line has `q` numbers, the value of `k` for each guest.

## Output

Print `q` numbers, the seat for each guest.

## Limits

- `1 ≤ n, q ≤ 100,000`
- each sold seat has a number from `1` to `1,000,000,000`, and all of them are different
- each `k` is from `1` to `1,000,000,000`
