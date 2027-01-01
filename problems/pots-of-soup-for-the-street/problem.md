---
title: Pots of soup for the street
level: medium
topic: binary-search
added: 2027-01-01T16:12:00+06:00
summary: Some things are in the kitchen, the rest can be bought. How many pots of soup can you make with the money?
time: 2
memory: 256
samples: 2
notes:
  - For 2 pots, 4 carrots and 2 onions are needed. You have one of each, so you buy 3 carrots and 1 onion for 9 + 2 = 11 coins. For 3 pots, you would need 5 × 3 + 2 × 2 = 19 coins, but you only have 17.
  - Each pot needs one piece of the first thing. You have none, and one costs 6 coins. With 5 coins you cannot make a single pot.
hints:
  - Suppose somebody tells you the number of pots. How do you find out what this costs?
  - If the money is enough for 10 pots, is it also enough for 9? So there is a border between the numbers that work and the ones that do not. How do you find such a border quickly?
  - Halve the range of possible numbers. For the number in the middle, add up the price of everything that is missing. Things of which you have more than enough cost nothing.
quiz:
  options: [greedy, dynamic-programming, heaps]
  tell: >-
    The largest number that still works is asked, and it is easy to check one number. Everything below a working number works too, so you can halve the range.
thinking:
  limits: >-
    There are up to 100,000 things, and the answer can be larger than 1,000,000,000,000. Trying all numbers is impossible. Halving the range takes about 40 checks with 100,000 steps each.
  slow: >-
    Make one pot after the other. Take what is there, and buy what is missing, until the money is used up.
  pattern: >-
    To compute the best number directly is hard, because each thing runs out at another time. To check one given number is easy. And the checks say yes up to the answer and no after it.
  build: >-
    For a number of pots, go through all things. What is missing is need × pots minus stock, but never less than zero. Pay for it, and stop when the money is not enough. Search the largest number with a yes by halving the range. For the upper end, look at each thing alone and see how far all the money would bring you.
  corners: >-
    A large stock of one thing does not give you money for another one. The answer can be zero. There may be no money at all. The price of everything can be too large for usual numbers, so compare before you multiply.
complexity:
  time: O(n × log(answer))
  space: O(n)
  why: The range is halved about 40 times, and each check looks at each thing once.
method:
  name: Guess the number and check the price
  spot:
    - The largest number that still works is asked
    - One given number is easy to check
    - If a number works, all smaller ones work too
  steps:
    - Write a check for one given number.
    - Find a range that surely holds the answer.
    - Check the middle and keep the right half.
    - Stop when only one number is left.
  why: >-
    For each thing, the number of missing pieces never gets smaller when there are more pots. So the whole price never gets smaller either. If the money is enough for some number of pots, it is enough for every smaller number. This means that the numbers from zero to the answer all pass the check, and all larger ones fail. The range always keeps a number that passes at its lower end, and everything above its upper end fails. Each check moves one of the two ends to the middle and keeps this true. When both ends meet, this number is the largest one that passes.
ways:
  - name: One pot after the other
    time: O(n × answer)
    note: Fine when the answer is small. Good for testing.
  - name: Sort by the time when each thing runs out
    time: O(n log n)
    note: Between two such times, the price of a pot does not change, so you can jump. This works, but there is more to get wrong.
  - name: Guess and check
    time: O(n × log(answer))
    note: Short and fast enough.
tips:
  - Check the two ends of the range first. Zero pots always work here, so it is a good lower end.
  - To avoid too large numbers, compare the missing pieces with money divided by price, and multiply only after that.
  - Round the middle up when the lower end moves to the middle. Otherwise the search can hang with two numbers left.
twists:
  - change: The shop has only a limited number of each thing.
    then: The check also fails when more pieces are missing than the shop has. All the rest stays the same.
  - change: The shop sells only full packs.
    then: Round the number of missing packs up in the check. More pots still never cost less.
  - change: You want to know the cheapest price for exactly k pots.
    then: No search is needed. Run the check once and add up the price.
practice:
  name: Hamburgers
  url: https://codeforces.com/problemset/problem/371/C
bug:
  hints:
    - In the samples, no thing is left over when the money decides about the answer.
    - Suppose there are 50 onions and you need only 3. How many are missing? What happens to the money in the broken code?
  broken: 'const missing = thing.need * pots - thing.stock'
  fixed: 'const missing = Math.max(0, thing.need * pots - thing.stock)'
  why: If you have more than you need, the difference is below zero. Then the broken code sells the rest to the shop and gets money for it.
---
Your street has a party, and you cook soup. One pot of soup needs `n` different things. For each of them, you know three numbers:

- how many pieces one pot needs,
- how many pieces are already in your kitchen,
- how much one more piece costs in the shop.

The shop has as many pieces as you want, but it does not buy anything from you. You have `money` coins.

What is the largest number of full pots that you can make?

## Input

The first line has `n` and `money`. Each of the next `n` lines has three numbers for one thing: `need`, `stock` and `price`.

## Output

Print the largest number of pots.

## Limits

- `1 ≤ n ≤ 100,000`
- `0 ≤ money ≤ 1,000,000,000,000`
- `1 ≤ need ≤ 1,000` and `1 ≤ price ≤ 1,000`
- `0 ≤ stock ≤ 1,000,000,000`
