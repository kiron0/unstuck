---
title: Voices for the fair
level: medium
topic: bitmask-dp
added: 2026-12-29T22:17:00+06:00
summary: Interpreters speak several languages, and each one has a price. What is the cheapest team that speaks all of them?
time: 2
memory: 256
samples: 2
notes:
  - The interpreters 1 and 2 together speak all three languages, for 5 + 4 = 9. Interpreter 3 alone would cost 10.
  - Nobody speaks language 2.
hints:
  - Trying all teams takes too long. But the number of languages is small. What is all that you must know about the team that you have so far?
  - Only the set of languages that it speaks. Two teams with the same set are equally useful, so you only keep the cheaper one.
  - Write a set of languages as a number with one bit for each language. For each interpreter and each set, compute the joined set and its price. Keep the best price for each set.
quiz:
  options: [fenwick-trees, linked-lists, geometry]
  tell: >-
    A few things must all be covered, and any overlap is allowed. There are only 2ᵐ sets of them.
thinking:
  limits: >-
    100 interpreters have far too many teams. But 16 languages have only 65,536 sets, and 100 × 65,536 is about 6.5 million.
  slow: >-
    Try each team, and check if all languages are there. This works for about 20 interpreters.
  pattern: >-
    If one side is small and must be covered completely, make the covered part the state. It does not matter who covered it, so all teams with the same part fall together.
  build: >-
    Let best[set] be the lowest price for a team that speaks at least the languages of this set, and that was built by joining. At first, only the empty set is possible, for 0. Go through the interpreters. For each set that is possible so far, join it with the languages of this interpreter by a bitwise or. If the price is lower than before, save it. The answer is the price of the full set.
  corners: >-
    Languages may overlap, so use or, and not plus. An interpreter who speaks none of the languages is useless, but does no harm. If the full set was never reached, print -1. The same interpreter can be used twice by the loop, but this only makes the team more expensive.
complexity:
  time: O(n × 2ᵐ)
  space: O(2ᵐ)
  why: Each interpreter is tried with each set of languages once.
method:
  name: Cover a small set
  spot:
    - All of at most about 20 things must be covered
    - Each choice covers several of them at once
    - Choices can overlap and have a price
  steps:
    - Give each thing one bit.
    - Save the best price for each set that is covered so far.
    - Join each choice with each set by a bitwise or.
    - Read the price of the full set.
  why: >-
    Take the cheapest team, and add its members in the order of the list. After each member, the languages so far form some set, and the loop has seen exactly this set at this moment. So it saved a price that is not higher than the price of these members. In the end, the full set has at most the price of the cheapest team. And no saved price is too low, because each one belongs to a real team, maybe with somebody paid twice for nothing.
ways:
  - name: Try all teams
    time: O(2ⁿ)
    note: For checking, up to about 18 interpreters.
  - name: One result for each set, by interpreters
    time: O(n × 2ᵐ)
    note: The usual way.
  - name: One result for each set, by the first missing language
    time: O(n × 2ᵐ)
    note: Somebody must speak the first missing language, so only try those. This is often much faster.
  - name: Take the best value for money again and again
    time: O(n × m)
    note: Not always the cheapest, but useful if there are hundreds of languages.
tips:
  - The full set is 2ᵐ - 1. Write this number down once, and use it everywhere.
  - If two interpreters speak the same languages, only the cheaper one matters.
  - To find the team itself, save the last interpreter and the set before for each set.
twists:
  - change: The team should have as few people as possible, and the price does not matter.
    then: Give each interpreter the price 1.
  - change: Each language must be spoken by two people.
    then: Each language has three states, 0, 1 and 2. Use numbers in base 3.
  - change: Each interpreter can only work in one language.
    then: This is a matching with prices between languages and interpreters.
practice:
  name: Smallest Sufficient Team
  url: https://leetcode.com/problems/smallest-sufficient-team/
bug:
  hints:
    - In the samples, no two members of the best team speak the same language.
    - Two interpreters both speak language 1, and you need both of them. Is language 1 covered then?
  broken: 'const joined = set ^ speaks[i]'
  fixed: 'const joined = set | speaks[i]'
  why: The broken line removes languages that both of them speak. But a language that is spoken twice is still covered, so the sets must be joined.
---
A fair has visitors who speak `m` different languages. You need a team of interpreters, so that for each language there is at least one person in the team who speaks it.

`n` interpreters are free on this day. For each one, you know the price for the day and the languages. You pay the full price for each person in the team, no matter how many of their languages you need.

What is the lowest total price?

## Input

The first line has `n` and `m`. Each of the next `n` lines belongs to one interpreter. It has the price, the number of languages, and then the numbers of these languages.

## Output

Print the lowest price, or `-1` if there is a language that nobody speaks.

## Limits

- `1 ≤ n ≤ 100`
- `1 ≤ m ≤ 16`
- each price is a number from `1` to `1,000,000`
- each interpreter speaks from `0` to `m` of the languages, and no language is listed twice
