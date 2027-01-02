---
title: Every card on every card
level: medium
topic: bits
added: 2027-01-02T07:16:00+06:00
summary: Light shines through holes in two cards and switches lamps on and off. Which lamps are on after all pairs?
time: 1
memory: 256
samples: 2
notes:
  - The four pairs let light through at the places 2, 4, 1 and 4. The lamp with the value 4 is switched twice, so it is off again. The lamps 1 and 2 are on, and their sum is 3.
  - The cards 6 and 3 have only the hole with the value 2 in common.
hints:
  - Look at a single lamp. When is it switched by a pair of cards? And what decides if it is on at the end?
  - Suppose x cards of the first pile and y cards of the second pile have a hole at this place. How often is the lamp switched?
  - A product is odd only if both numbers are odd. So you only have to know for each pile if the number of holes is odd or even at each place. Which operation tells you this for all places at once?
quiz:
  options: [number-theory, hashing, prefix-sums]
  tell: >-
    Each place of the binary numbers can be looked at alone, and only odd or even counts.
thinking:
  limits: >-
    There are up to 200,000 cards in each pile. This gives up to 40,000,000,000 pairs, so no pair can be looked at on its own.
  slow: >-
    Go through all pairs, find the common holes, and switch the lamps.
  pattern: >-
    A lamp is switched x times y times. Whether this is odd depends only on x and y being odd.
  build: >-
    Join all numbers of the first pile with XOR. The result has a 1 at each place where an odd number of cards has a hole. Do the same with the second pile. Then join both results with AND, because both numbers must be odd. This is the answer.
  corners: >-
    The piles can have different sizes. A card can be 0 and have no hole at all. If a pile has the same card twice, the two cards cancel each other out.
complexity:
  time: O(n + m)
  space: O(1)
  why: Each card is used once.
method:
  name: Count odd or even for each place
  spot:
    - All pairs of two lists are joined
    - The results are added without a carry
    - Each binary place is independent
  steps:
    - Look at one binary place alone.
    - Count how many pairs have an effect.
    - Keep only odd or even.
    - Do it for all places at once.
  why: >-
    Look at one place. A pair lets light through only if both cards have a hole there. With x such cards in the first pile and y in the second one, there are x times y pairs of this kind. The lamp begins dark, and each of these pairs switches it. So it is on at the end exactly if x times y is odd, and this is true only if x and y are both odd. XOR of all cards in a pile gives 1 at a place exactly if the number of cards with a hole there is odd. So AND of both results gives 1 exactly for the lamps that are on. All places are handled at the same time, because neither XOR nor AND mixes different places.
ways:
  - name: All pairs
    time: O(n × m)
    note: Just what the story says. Good for testing.
  - name: Place by place
    time: O((n + m) × 30)
    note: Count the holes for each of the 30 places in both piles. This is fast enough and easy to believe.
  - name: XOR and then AND
    time: O(n + m)
    note: The same counting, for all places at once.
tips:
  - If numbers are only joined with AND, OR and XOR, look at one binary place first.
  - Switching twice changes nothing. Only odd or even counts.
  - AND works with XOR like times with plus. So a sum over all pairs is a product of two sums.
twists:
  - change: The pairs are joined with OR in place of AND.
    then: A pair has an effect if at least one card has a hole. Count all pairs without the ones where both have none, again only odd or even.
  - change: The pairs are joined with XOR.
    then: Then each card of the first pile comes m times, and each one of the second pile n times. Only odd or even of n and m matters.
  - change: You want the normal sum of all results.
    then: Count x and y for each place, and add x times y times the value of the place.
practice:
  name: Find XOR Sum of All Pairs Bitwise AND
  url: https://leetcode.com/problems/find-xor-sum-of-all-pairs-bitwise-and/
bug:
  hints:
    - In the samples, no two cards of the second pile have a hole at the same place.
    - Put one card with the value 1 on the first pile, and two cards with the value 1 on the second one. How often is the lamp switched?
  broken: 'const back = second.reduce((all, card) => all | card, 0)'
  fixed: 'const back = second.reduce((all, card) => all ^ card, 0)'
  why: OR only tells if there is at least one hole. But an even number of holes switches the lamp back off, so you need to know if the number is odd.
---
In a museum, there is an old machine with 30 lamps. They have the values 1, 2, 4, 8 and so on, and at the start, all of them are off. There are also two piles of cards. Each card has holes, and each hole belongs to one lamp. The number on a card is the sum of the values of its holes.

You take one card of the first pile and one card of the second pile, and put them on top of each other into the machine. Light only goes through at places where both cards have a hole. Each lamp that gets light is switched. If it was off, it goes on, and if it was on, it goes off.

You do this with every card of the first pile and every card of the second pile, so that each pair is used exactly once. Which lamps are on at the end?

## Input

The first line has `n` and `m`, the sizes of the two piles. The second line has the `n` numbers of the first pile. The third line has the `m` numbers of the second pile.

## Output

Print the sum of the values of all lamps that are on.

## Limits

- `1 ≤ n, m ≤ 200,000`
- each number is from `0` to `1,000,000,000`
