---
title: No result twice
level: medium
topic: matching
added: 2027-01-02T20:18:00+06:00
summary: Choose plus, minus or times for each card, so that no result appears twice. How many cards can you use?
time: 1
memory: 256
samples: 2
notes:
  - The results 5 - 1 and 3 + 1 are both 4, so they cannot be used together. But 5 + 1 = 6, 3 + 1 = 4 and 2 × 1 = 2 are all different.
  - Each card can only give 4, 0 or 4. So at most two cards can be used.
hints:
  - Each card offers up to three results, and each result can be used by only one card. What kind of question is this?
  - Give results to the cards one by one. What can you do if all results of a card are taken already?
  - Ask one of the other cards to change to another of its results. This card may have to ask again. How do you avoid asking in circles?
quiz:
  options: [greedy, backtracking, hashing]
  tell: >-
    Each item has a few wishes, and each wish can be given only once. As many items as possible should get one.
thinking:
  limits: >-
    There are up to 2,000 cards with 3 results each, so there are at most 6,000 different results. Trying all choices would be 3 to the power of 2,000.
  slow: >-
    Try each of the three signs for each card, and also try to leave the card out.
  pattern: >-
    The sizes of the numbers do not matter. Only the question which cards share a result is important.
  build: >-
    Make a map that tells for each result which card uses it now. Go through the cards. For each card, look at its three results. If a result is free, take it. If it is used, ask its card to move to another of its own results, which works in the same way. If the other card finds something, the result is free, and you take it. During the search for one card, ask for each result only once. Each card that finds a result adds 1 to the answer. A card that finds nothing is left out forever.
  corners: >-
    Two results of the same card can be equal, like 2 + 2 and 2 × 2. The results can be negative or 0. In minus, the order matters, because 1 - 2 is not the same as 2 - 1.
complexity:
  time: O(n²)
  space: O(n)
  why: For each card, one search looks at each of the other cards at most once, and each of them has only three results.
method:
  name: Move others to make room
  spot:
    - Each item can choose from a short list
    - Each choice can be used only once
    - The largest number of items is asked
  steps:
    - Connect each item with its choices.
    - Give each new item a free choice.
    - If there is none, ask the owners to move.
    - Count the items that find a place.
  why: >-
    The search finds a chain. It begins with the new card, goes to a used result, to its card, to another result of this card, and so on, until a free result is found. Then each card on the chain moves one step, so nobody loses a place, and one more card is used. If there is no such chain, is it really impossible to use more cards? Compare the present choice with a better one. Draw a line for each card and its result in both choices. The lines form chains and rings in which both choices take turns. The better choice has more lines, so in one of the chains it has one line more than the present one. This chain begins at a card that is not used and ends at a result that is free, so it is exactly a chain that the search would find. And a card that finds nothing now finds nothing later either, because later chains only add more used results.
ways:
  - name: All choices
    time: O(4ⁿ)
    note: Three signs or leaving the card out. Good for testing with few cards.
  - name: Chains of moves
    time: O(n²)
    note: Short code and fast, because each card has only three results.
  - name: Groups of results
    time: O(n)
    note: If each card had only two results, a union-find would be enough. A group with r results can serve at most r cards.
tips:
  - If the values are strange, forget them and only look at who shares what.
  - Before you say that there is no room, ask if somebody else can move.
  - In each search, mark what was asked already, so that it cannot run in circles.
twists:
  - change: You must use all cards, or say that it is impossible.
    then: Stop as soon as one card finds nothing.
  - change: Each result may be used by two cards.
    then: Keep up to two owners for each result, and ask each of them to move if it is full.
  - change: Each card has a value, and the sum of the used cards should be large.
    then: Go through the cards from the most valuable one to the least valuable one. The same search then gives the best sum.
practice:
  name: Elementary Math
  url: https://open.kattis.com/problems/elementarymath
bug:
  hints:
    - In the samples, the first number of a card is never smaller than the second one.
    - Take the card with 1 and 2. Which results can it give, and is one of them negative?
  broken: 'const results = cards.map(([a, b]) => [a + b, Math.abs(a - b), a * b])'
  fixed: 'const results = cards.map(([a, b]) => [a + b, a - b, a * b])'
  why: The result of 1 - 2 is -1 and not 1. The broken line mixes up these two results, so cards that could both be used take the same place.
---
On each of `n` cards, there are two whole numbers `a` and `b`. For each card that you use, you choose one of the signs plus, minus or times, and write down the result of `a + b`, `a - b` or `a × b`.

No result may appear twice among all cards that you use. You can leave out cards.

How many cards can you use at most?

## Input

The first line has `n`. Then `n` lines follow with `a` and `b`.

## Output

Print the largest number of cards.

## Limits

- `1 ≤ n ≤ 2,000`
- `a` and `b` are from `-1,000,000` to `1,000,000`
