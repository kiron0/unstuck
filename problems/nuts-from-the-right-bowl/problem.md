---
title: Nuts from the right bowl
level: medium
topic: games
added: 2027-01-01T12:21:00+06:00
summary: Each bowl has its own limit for one turn. Find the first bowl where you can make a winning move.
time: 2
memory: 256
samples: 2
notes:
  - Take 3 nuts from the first bowl. Then both bowls have 2 nuts with limits of 3 and 5, and you can copy each move of the other player.
  - No move helps you. If you take x nuts, the other player fills this up to 4 in the first bowl or to 3 in the second one.
hints:
  - Look at a single bowl with a limit of 3. For which numbers of nuts does the player to move lose?
  - These are the multiples of 4, so the remainder by 4 decides. What is the value of a bowl if you compare it with a heap in the game of Nim?
  - It is the number of nuts modulo the limit plus 1. Join all values with XOR. A winning move has to change one bowl so that the XOR becomes 0. Work out which value this bowl needs, and how many nuts you have to take.
quiz:
  options: [greedy, number-theory, bits]
  tell: >-
    Two players, several separate bowls, and the last move wins. So give each bowl a value, and join them with XOR.
thinking:
  limits: >-
    There are up to 200,000 bowls with up to 1,000,000,000 nuts each. So no table over the nuts is possible, and each bowl should need only a few steps.
  slow: >-
    Compute for every possible state of all bowls whether the player to move wins.
  pattern: >-
    With a limit of k, the values 0, 1, ..., k repeat again and again. For if the other player takes x nuts, you can take k + 1 - x and get back to the same remainder.
  build: >-
    The value of a bowl with s nuts and the limit k is s modulo (k + 1). Let total be the XOR of all values. If it is 0, you lose. Otherwise, go through the bowls. This bowl needs the value wanted = total XOR value. It must be at most k. Then you have to take (s - wanted) modulo (k + 1) nuts, and the bowl must have that many.
  corners: >-
    The needed value can be larger than the present one. Then you take so many nuts that you come to the next lower block. This works only if there are enough nuts. A limit can be larger than the number of nuts, and then the value is the number of nuts itself.
complexity:
  time: O(n)
  space: O(n)
  why: There are two walks over the bowls, with a few steps for each of them.
method:
  name: Remainders as Nim values
  spot:
    - Each part has a limit for one move
    - The parts do not influence each other
    - The last move wins
  steps:
    - Find the value of a part by its remainder.
    - Join all values with XOR.
    - For each part, work out the value it would need.
    - Check that the move to it is allowed.
  why: >-
    The value of a position is the smallest number that no move reaches. With 0 to k nuts, each smaller number can be reached, so the value is the number of nuts. With k + 1 nuts, all numbers from 1 to k can be reached, but not 0. So the value is 0, and from there on everything repeats. For in any block of k nuts right below s, all values appear exactly once except the value of s itself. Several parts together behave like Nim heaps with these values. So the player to move loses exactly if the XOR is 0. A move in one bowl wins exactly if this bowl gets the value total XOR value, because then all values together give 0. Among the next k smaller numbers of nuts, this value appears at most once. So there is at most one such move for each bowl.
ways:
  - name: Play everything
    time: huge
    note: Win or lose for each state. Good for testing with a few nuts.
  - name: Table for each bowl
    time: O(s × k)
    note: The smallest missing number for each number of nuts. This is the way to discover the pattern.
  - name: Remainders
    time: O(n)
    note: The pattern as a formula.
tips:
  - If you do not see the values, print them for small cases. Patterns with remainders are easy to spot.
  - Moves that raise the value of a bowl are allowed too. Do not look only for smaller values.
  - At least one bowl always has a winning move if the XOR is not 0. Look at the highest digit of the XOR to see why.
twists:
  - change: Whoever takes the last nut loses.
    then: The values stay useful, but there is a special end. As long as some bowl has a value above 1, play as before. At the end, leave an odd number of bowls with the value 1.
  - change: You may also take all nuts of a bowl at once.
    then: The pattern changes. Print the values of small bowls, and look for the new rule.
  - change: The number of all winning first moves is asked.
    then: There is at most one for each bowl, so count the bowls in which the check succeeds.
practice:
  name: Nim Game II
  url: https://cses.fi/problemset/task/1098
bug:
  hints:
    - In the samples, the first bowl always has enough nuts.
    - There are two bowls with 1 and 2 nuts, both with a limit of 3. How many nuts would you have to take from the first bowl?
  broken: 'if (wanted <= limit && amount > 0) return `${i + 1} ${amount}`'
  fixed: 'if (wanted <= limit && amount > 0 && amount <= nuts) return `${i + 1} ${amount}`'
  why: The formula works with remainders and does not know how many nuts are really there. You cannot take 3 nuts from a bowl with only 1.
---
On a table, there are `n` bowls of nuts. You play a game with a friend, and you have the first turn.

In each turn, a player chooses one bowl and takes at least one nut from it. Each bowl has a small card with its own limit. Nobody may take more nuts than this limit from the bowl in a single turn. Whoever takes the very last nut from the table wins.

Both of you play as well as possible. Find a first move after which you can surely win. If there are several, choose the bowl with the smallest number.

## Input

The first line has `n`. Each of the next `n` lines has two numbers for a bowl, its nuts and its limit.

## Output

Print two numbers, the number of the bowl and how many nuts you take. If you cannot win, print `0 0`.

## Limits

- `1 ≤ n ≤ 200,000`
- each bowl has from `1` to `1,000,000,000` nuts
- each limit is from `1` to `1,000,000,000`
