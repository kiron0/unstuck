---
title: Every card and its double
level: medium
topic: hashing
added: 2027-01-02T09:16:00+06:00
summary: Make pairs of cards where one number is twice the other. How many pairs can you make at most?
time: 1
memory: 256
samples: 2
notes:
  - One best way is to pair 1 with 2, and 4 with 8. The pair of 2 and 4 would leave the cards 1 and 8 alone.
  - The card with -3 fits to the one with -6. The card with 3 has no partner.
hints:
  - Which cards can a card with the number x be paired with? There are only two kinds. Is there a card with only one kind of partner?
  - Look at the card that is closest to 0, but not 0. Its half cannot be there. So which partner is the only one?
  - Count how often each number is there. Go through the numbers from small to large without looking at the sign. How many pairs do you make with each number, and what do you do with the partners?
quiz:
  options: [greedy, two-pointers, graphs]
  tell: >-
    For each number, you need to know at once how many cards with the double number are left. A table from numbers to counts answers this.
thinking:
  limits: >-
    There are up to 200,000 cards, so comparing all pairs of cards is too slow. Each card should be looked up in one step.
  slow: >-
    For each card, in the order of their size, search through all other cards for a free one with the double number.
  pattern: >-
    The smallest card has no choice. Once it has its partner or stays alone, the next one is the smallest and has no choice either.
  build: >-
    Count the cards of each number in a map. Sort the different numbers by their distance from 0. For each number x, take the smaller one of two counts, the cards with x that are left and the cards with 2 × x that are left. This is the number of pairs. Subtract it from the count of 2 × x. The number 0 is special, because it is its own double. There, every two cards make a pair.
  corners: >-
    Numbers can be negative, and the double of -3 is -6, which is smaller. So sort by the distance from 0. Cards with 0 are only paired with each other. The same number can be there many times. Some cards can stay alone.
complexity:
  time: O(n × log(n))
  space: O(n)
  why: Sorting the different numbers takes this time. Each look-up in the map takes one step.
method:
  name: Smallest first, with a table of counts
  spot:
    - Items are paired by an exact rule
    - The smallest item has only one possible partner
    - Equal items come up often
  steps:
    - Count each value.
    - Sort by size without the sign.
    - Pair as many as possible with the only partner.
    - Lower the count of the partners.
  why: >-
    Take the numbers that are not 0, and look at the one that is closest to 0. Call it x. A card with x could be paired with a card that has half of x or with one that has 2 × x. There is no half, so 2 × x is the only way. Suppose that a best plan leaves a card with x alone, although a card with 2 × x is there. This other card is alone too, and then one more pair is possible, or it has a partner with 4 × x. Then you can give it to x instead, and the number of pairs stays the same. So it is never wrong to pair as many cards with x as possible. After that, the cards with x are finished, and the same argument works for the next number. The cards with 0 have nothing to do with the others.
ways:
  - name: Search for each card
    time: O(n²)
    note: Sort the cards, and look for a free partner each time. Good for testing.
  - name: Two fingers on the sorted cards
    time: O(n × log(n))
    note: One finger shows the card, and the other one shows where its double would be. Negative and positive cards are handled on their own.
  - name: Counts in a map
    time: O(n × log(n))
    note: Equal cards are handled together.
tips:
  - Begin with the item that has the fewest choices.
  - For negative numbers, sort by the distance from 0 when doubling is involved.
  - Ask if a value can be its own partner. Here, this is only 0.
twists:
  - change: Two cards fit if their sum is exactly t.
    then: Then each card has only one kind of partner. Take the smaller count of x and t - x, and handle the half of t on its own.
  - change: One number must be at least twice as large as the other one.
    then: Exact look-ups do not help. Sort the cards, and pair the smaller half with the larger half with two fingers.
  - change: Each pair earns the sum of its two numbers.
    then: Then the number of pairs is not the goal any more. In each chain x, 2 × x, 4 × x and so on, use a small table.
practice:
  name: Array of Doubled Pairs
  url: https://leetcode.com/problems/array-of-doubled-pairs/
bug:
  hints:
    - In the samples, no card has a special number.
    - Try three cards with the number 0. How many pairs can you make? What does the broken code say?
  broken: 'const pairs = Math.min(count, left.get(2 * number) ?? 0)'
  fixed: 'const pairs = number === 0 ? Math.floor(count / 2) : Math.min(count, left.get(2 * number) ?? 0)'
  why: The double of 0 is 0. So the broken line pairs each card with itself and counts too many pairs.
---
On a table, there are `n` cards with a whole number on each of them. Two cards fit together if the number on one of them is exactly twice the number on the other one. For example, 3 and 6 fit, and also -5 and -10.

You want to put the cards together in pairs that fit. Each card can be in at most one pair, and cards can be left over.

What is the largest possible number of pairs?

## Input

The first line has `n`. The second line has the `n` numbers.

## Output

Print the largest number of pairs.

## Limits

- `1 ≤ n ≤ 200,000`
- each number is from `-1,000,000,000` to `1,000,000,000`
