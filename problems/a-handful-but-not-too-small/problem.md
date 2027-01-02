---
title: A handful, but not too small
level: hard
topic: games
added: 2027-01-02T15:16:00+06:00
summary: Take from l to r nuts from one bowl. In how many bowls can a winning first turn begin?
time: 1
memory: 256
samples: 2
notes:
  - Take 2 or 3 nuts from the only bowl. Then at most one nut is left, and the other player cannot move.
  - Both bowls are the same. Whatever you do in one bowl, the other player can do in the other bowl. So no first turn wins.
hints:
  - Begin with one bowl. Write down for small numbers of nuts who wins. If the other player takes t nuts, how many can you take so that both together are always the same number?
  - With more bowls, each bowl needs a number, its Grundy value. It is the smallest number that no allowed turn can reach. Compute it for l = 2 and r = 5 by hand. Do you see a pattern?
  - You know which value the chosen bowl must have after your turn. This value can also be larger than the old one. Which numbers of nuts have this value, and can you reach one of them?
quiz:
  options: [bits, number-theory, dynamic-programming]
  tell: >-
    Two players take turns in many bowls, and who cannot move loses. Each bowl gets a value, and the values are joined with XOR.
thinking:
  limits: >-
    There are up to 200,000 bowls with up to 1,000,000,000 nuts each. So not even one table over all numbers of nuts is possible. There must be a formula.
  slow: >-
    Compute the value for each number of nuts from the values of all numbers that can be reached, and then try every first turn.
  pattern: >-
    The values repeat after l + r nuts. Inside of one such block, the value grows by 1 after each l nuts.
  build: >-
    The value of a bowl with a nuts is the remainder of a divided by l + r, and this divided by l and rounded down. Join the values of all bowls with XOR. If the result is 0, no first turn wins. Otherwise, a bowl with the value v must get the value v XOR result. Numbers of nuts with this value form one short stretch in each block. Your turn leaves between a - r and a - l nuts, and never less than 0. Count how many numbers up to a border lie in such a stretch, and compare the counts at both borders. If the counts differ, a winning turn is possible in this bowl.
  corners: >-
    A bowl with fewer than l nuts has no turn. The needed value may be larger than the old one, and still be reachable. The last stretch in a block can be shorter than l. The needed value may be so large that no number of nuts has it.
complexity:
  time: O(n)
  space: O(n)
  why: Each bowl needs a few divisions.
method:
  name: Values that repeat, and a reachable target
  spot:
    - Many separate piles
    - Each turn takes a limited amount from one pile
    - All winning first moves are counted
  steps:
    - Find the values of small piles.
    - Guess and prove the repeating formula.
    - Join all values with XOR.
    - Look for the target value among reachable sizes.
  why: >-
    First the formula. Let m be l + r, and let a have the remainder s after dividing by m. Its value should be s divided by l, rounded down. Call it v. A smaller value w belongs to the numbers from l × w to l × w + l - 1. To get down to the lowest of them, you take at least l nuts. To get down to the highest of them, you take at most s - l + 1 nuts, and this is at most r. So at least one of them is in range, and all smaller values can be reached. The value v itself cannot be reached. Numbers with the same value in the same block are less than l apart. In two different blocks, they are more than m - l = r apart. So both are out of range. This means that v is exactly the smallest number that cannot be reached. Now the main fact about such games. The player who moves loses exactly if the XOR of all values is 0. So a first turn wins exactly if it makes the XOR 0, and for this, the bowl with the value v must get the value v XOR result. The method checks whether a number with this value lies in the reachable range.
ways:
  - name: A table of values
    time: O(largest a × r)
    note: Good for testing and for finding the pattern.
  - name: Formula and counting
    time: O(n)
    note: Works for huge bowls.
tips:
  - Print the values for small numbers first. Patterns like blocks are easy to see and can then be proved.
  - In such a game, a winning turn can also make the value of a pile larger.
  - To see if a range contains a number with some remainders, count them up to both borders and compare.
twists:
  - change: Any number from 1 to r may be taken.
    then: This is the case l = 1. The value is the remainder of a divided by r + 1.
  - change: The player who takes the last nut loses.
    then: Then the values are not enough in general. Positions at the end of the game must be studied alone.
  - change: The allowed amounts are any list of numbers.
    then: The values still repeat after some time, but there is no simple formula. Compute a table until you find the period.
practice:
  name: Constrained Nim 2
  url: https://atcoder.jp/contests/abc297/tasks/abc297_g
bug:
  hints:
    - In the samples, each winning turn makes the value of its bowl smaller.
    - Take 1 or 2 nuts from two bowls with 3 and 1 nuts. Can you win by starting with the bowl of 3?
  broken: 'if (target < value) bowls++'
  fixed: 'if (sizesUpTo(nuts - l, target) > sizesUpTo(nuts - r - 1, target)) bowls++'
  why: The value of a bowl can also grow in one turn. The broken line misses all winning turns of this kind.
---
On a table, there are `n` bowls with nuts. Two players take turns. In each turn, a player chooses one bowl and takes at least `l` and at most `r` nuts out of it.

A player who cannot do this any more loses the game.

You begin, and both of you play as well as possible. In how many different bowls can you begin so that you can still be sure to win?

## Input

The first line has `n`, `l` and `r`. The second line has the `n` numbers of nuts.

## Output

Print the number of bowls. If you cannot win, print 0.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ l ≤ r ≤ 1,000,000,000`
- each bowl has from `1` to `1,000,000,000` nuts
