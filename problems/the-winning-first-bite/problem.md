---
title: The winning first bite
level: medium
topic: games
added: 2027-01-01T08:21:00+06:00
summary: Two players take biscuits from plates in turn, and the last one wins. Find a first move that wins for sure.
time: 2
memory: 256
samples: 2
notes:
  - After this move, both plates have 4 biscuits. From now on, copy every move of the other player on the other plate.
  - Here, the other player can copy you, so there is no winning move.
hints:
  - Play with two plates first. When can the second player always answer, and how?
  - With equal plates, you can copy each move. With more plates, you need a similar balance. Write the numbers in binary. What is special if each binary digit appears an even number of times?
  - Combine all plates by XOR. If the result is 0, every move destroys the balance, and the other player can restore it. Otherwise, find a plate p with (p XOR result) < p, and leave exactly p XOR result biscuits on it.
quiz:
  options: [bits, greedy, dynamic-programming]
  tell: >-
    Two players move in turn, nothing is hidden, and there is no luck. So each position is either won or lost for the one who has to move.
thinking:
  limits: >-
    There are up to 200,000 plates with up to 1,000,000,000 biscuits each. The number of positions is gigantic, so you cannot try out games. A rule for the whole position is needed.
  slow: >-
    Compute for each position if it is won, by trying all moves with a recursion. This works for some small plates.
  pattern: >-
    If you can always bring the game back into balance, you win, because the empty table is balanced too. For plates with biscuits, the balance is that every binary digit appears an even number of times. This is exactly an XOR of 0.
  build: >-
    Compute the XOR of all plates. If it is 0, print -1. Otherwise, go through the plates in order. For each plate, compute what should be left, the number of biscuits XOR the result. If this is smaller than the number of biscuits, print the plate and the difference, and stop.
  corners: >-
    Not every plate can be used, because you can only take biscuits and never add any. With one plate, take everything. The numbers fit into 30 binary digits, so normal XOR is safe in TypeScript.
complexity:
  time: O(n)
  space: O(1)
  why: There is one walk for the XOR, and one for the plate.
method:
  name: Bring the XOR to 0
  spot:
    - Several independent piles
    - A move takes any number of items from one pile
    - Whoever takes the last item wins
  steps:
    - Combine all piles by XOR.
    - If it is 0, the player to move loses.
    - Find a pile that gets smaller by XOR with the result.
    - Reduce it to exactly this size.
  why: >-
    Call a position balanced if the XOR of all plates is 0. The empty table is balanced, and the player who has to move there has lost. From a balanced position, each move changes exactly one plate, so the XOR changes too and is not 0 any more. From any other position, there is a move to a balanced one. To see this, look at the highest binary digit of the XOR. It appears in an odd number of plates, so at least one plate p has it. In p XOR result, this digit becomes 0, and only smaller digits can change. So the new number is smaller than p, and the move is allowed. After it, the XOR is 0. So a player who finds no balance can create one each time, and the other player always gets a balanced position. As the biscuits run out, it is the other player who finds the empty table.
ways:
  - name: Try all games
    time: gigantic
    note: With a memory for known positions. Good for testing with small plates.
  - name: Count each binary digit
    time: O(n × 30)
    note: The same as XOR, but digit by digit. It shows well what is going on.
  - name: XOR
    time: O(n)
    note: This game is called Nim, and it is the base for many other games.
tips:
  - Look for a position in which the second player can always answer. Equal plates are the first example.
  - To prove such a rule, show two things. From a good position, all moves lead to bad ones, and from a bad one, at least one move leads to a good one.
  - Many games with several independent parts are Nim in disguise. Each part then gets a number that plays the role of a plate.
twists:
  - change: Whoever takes the last biscuit loses.
    then: Play in the same way until your move would leave only plates with one biscuit. Then leave an odd number of such plates.
  - change: You may take at most k biscuits in one move.
    then: Use the remainder of each plate divided by k + 1 in place of its number.
  - change: You may also put biscuits back on a plate.
    then: If there is a limit for this, the rule stays the same. The winner just takes the added biscuits away again.
practice:
  name: Nim Game I
  url: https://cses.fi/problemset/task/1730
bug:
  hints:
    - In the samples, the first plate is fine for the winning move, or there is none.
    - Take the plates 1, 2 and 5. What should be left on the first plate? Is this possible?
  broken: 'if (total > 0) return `${i + 1} ${biscuits - (biscuits ^ total)}`'
  fixed: 'if ((biscuits ^ total) < biscuits) return `${i + 1} ${biscuits - (biscuits ^ total)}`'
  why: The broken line always uses the first plate. But some plates would need more biscuits for the balance, and you can only take some away.
---
You and a friend play a game with biscuits. On the table, there are `n` plates. You move first, and then you take turns.

In each move, a player chooses one plate and eats as many biscuits from it as they like, but at least one. Whoever eats the last biscuit on the table wins.

Your friend plays perfectly. Is there a first move with which you can win for sure?

## Input

The first line has `n`. The second line has `n` numbers, the biscuits on the plates `1` to `n`.

## Output

Print the number of the plate and how many biscuits you take from it. If several plates are possible, choose the one with the smallest number. If you cannot win for sure, print `-1`.

## Limits

- `1 ≤ n ≤ 200,000`
- each plate has from `1` to `1,000,000,000` biscuits
