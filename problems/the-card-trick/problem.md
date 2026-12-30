---
title: The card trick
level: medium
topic: queues
added: 2026-12-30T04:20:00+06:00
summary: One card goes on the table, the next k go under the pile. How must the cards lie so that they come out sorted?
time: 1
memory: 256
samples: 2
notes:
  - Card 1 goes on the table, 5 goes under the pile, 2 on the table, 4 under the pile, and 3 on the table. Now 5 is on top of 4, so 5 goes under, and 4 and 5 come out.
  - After each card on the table, two cards go under the pile.
hints:
  - Take a pile and just do the trick. The cards come out in a mess. But what do you learn from it about the places in the pile?
  - Put a pile on the table in which each card shows its own place from the top. The first card that comes out shows the place where card 1 has to be. And the second one?
  - Keep the places in a queue, from top to bottom. Take one place out for the next card, and then move k places from the front to the back.
quiz:
  options: [number-theory, trees, bits]
  tell: >-
    Cards leave at the top and come back at the bottom. This is exactly a list with a front for taking and a back for adding.
thinking:
  limits: >-
    There are up to 100,000 cards, and up to 20 go under the pile in each step. These are about two million moves, which is fine if each move is quick.
  slow: >-
    Try all orders of the cards, do the trick with each one, and look if the cards come out sorted.
  pattern: >-
    Which place comes out when does not depend on what is written on the cards. So do the trick once with the places themselves.
  build: >-
    Fill a queue with the places 0 to n - 1. For each card from 1 to n, take the place at the front and write the card there. Then move k places from the front to the back. If only a few places are left, going around once changes nothing, so the remainder of k is enough.
  corners: >-
    When fewer than k cards are left, some of them go under the pile more than once. Do not stop after each card has moved once. When the last card is on the table, nothing is left to move. In many languages, taking the first item out of a list moves all others, so use a pointer to the front.
complexity:
  time: O(n × k)
  space: O(n × k)
  why: Each card causes at most k moves. The list grows with each move, up to about two million places. A ring of fixed size would need less memory.
method:
  name: Run it once with the places
  spot:
    - A fixed process mixes items
    - You know the result and look for the start
    - The process does not look at the values
  steps:
    - Give each place its own number.
    - Run the process with these numbers.
    - Read off which place comes out at which time.
    - Put each wanted value at its place.
  why: >-
    The steps of the trick never depend on the faces of the cards. So the same places come out in the same order, for each pile of this size. If the place p comes out as number c, then the card that lies at p comes out as number c. So card c must lie at p. This fixes one card for each place, and so there is exactly one right pile.
ways:
  - name: Try all orders
    time: O(n! × n × k)
    note: Good for checking with up to 6 cards.
  - name: The trick with the places
    time: O(n × k)
    note: Forward in time, with one queue.
  - name: The trick backwards
    time: O(n × k)
    note: Start with the last card. Take k cards from the bottom to the top, and put the next smaller card on top of them.
  - name: Places in a tree
    time: O(n log n)
    note: Compute the next place by counting. Needed if k is very large.
tips:
  - If you look for a start that leads to a known end, try the process with numbers for the places first.
  - Going backwards also works, but each step must be turned around, and so must their order. Forward with places is easier to get right.
  - An array and a number for its front make a fast queue in any language.
twists:
  - change: The cards have any numbers on them, not 1 to n.
    then: Sort them, and put the smallest at the place that comes out first.
  - change: The number of cards that go under the pile grows by one each time.
    then: The same idea works. The moves can be many, so take the remainder by the number of cards that are left.
  - change: Which card comes out last?
    then: You do not need the whole pile. There is a short rule that adds one card at a time.
practice:
  name: Reveal Cards In Increasing Order
  url: https://leetcode.com/problems/reveal-cards-in-increasing-order/
bug:
  hints:
    - In the samples, at most two cards go under the pile in each step.
    - Two cards are left, and three must go under the pile. Which card is on top after that?
  broken: 'const moves = Math.min(k, left)'
  fixed: 'const moves = left ? k % left : 0'
  why: The broken line stops when each card has moved once. But three moves with two cards bring the other card to the top.
---
On the street, somebody shows a trick with `n` cards, which have the numbers `1` to `n`. The cards lie in a pile, face down.

The top card goes on the table, face up. Then the next `k` cards go from the top to the bottom of the pile, one after another. This is repeated until the pile is empty. If there are fewer than `k` cards in the pile, some of them go to the bottom more than once.

And everybody claps, because the cards on the table come out in the order `1`, `2`, `3` and so on, up to `n`.

You want to do the same trick. How do you have to arrange the pile before you start?

## Input

The first line has `n` and `k`.

## Output

Print the numbers of the cards in the pile, from top to bottom.

## Limits

- `1 ≤ n ≤ 100,000`
- `1 ≤ k ≤ 20`
