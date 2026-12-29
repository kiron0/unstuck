---
title: Ferry duel
level: hard
topic: games
added: 2026-12-29T07:17:00+06:00
summary: Two players move one boat along ferry lines, and whoever is stuck loses. With circles, a game may never end.
time: 2
memory: 256
samples: 2
notes:
  - No ferry leaves island 4, so whoever is there has lost. From island 3 you can go there, so it wins. The only way from island 2 leads to island 3, so it loses, and island 1 wins.
  - From islands 1 and 2, the players go back and forth forever. From island 3, the first player moves to island 4 and wins.
hints:
  - For some islands, the result is clear at once. Which ones? And what does this tell you about the islands from which you can get there?
  - An island is won if one ferry leads to a lost island. It is lost only if all ferries lead to won islands. So work backwards from the islands without ferries.
  - Give each island a counter for its ferries that do not yet lead to a won island. When it reaches zero, the island is lost. Islands that never get a result are draws.
quiz:
  options: [shortest-paths, greedy, two-pointers]
  tell: >-
    Two players take turns and play perfectly, and a position is good if it leaves the other player in a bad one. So the results spread backwards from the end of the game.
thinking:
  limits: >-
    There are 200,000 islands and as many ferries. So each ferry can be looked at only a few times. And because of the circles, you cannot simply solve one island after another with a recursive function.
  slow: >-
    Go through all islands again and again, and set each result that is clear by now. Stop when nothing changes. In a long chain, each round may only find one new result.
  pattern: >-
    A result only changes something for the islands that lead there. So look backwards along the ferries, from each island with a new result. One good ferry is enough to win. To lose, all of them must be bad, and a counter notices when the last one is.
  build: >-
    Store for each island where its ferries come from, and count how many leave. Put all islands without a leaving ferry into a queue, as lost. Take one island after the other. If it is lost, each open island that leads to it is won. If it is won, lower the counter of each open island that leads to it, and at zero this island is lost. Every new result goes into the queue.
  corners: >-
    An island without a result at the end is a draw. There, no player can force a win, and one of them can always stay on a circle. Do not change a result that is already set. If the ferries have no circle at all, there are no draws.
complexity:
  time: O(n + m)
  space: O(n + m)
  why: Each island enters the queue at most once, and each ferry is looked at once from its end.
method:
  name: Work backwards from the end
  spot:
    - Two players move in the same graph
    - The graph can have circles, so a game may never end
    - The result of the last positions is known
  steps:
    - Mark the final positions and put them into a queue.
    - Walk backwards. A position that leads to a lost one is won.
    - A position is lost when its last open move leads to a won one.
    - What stays open is a draw.
  why: >-
    Each result that is set follows from results that are already right, so it is right as well. It also has a number of moves after which the game ends. Now take an open island at the end. It has no ferry to a lost island, or it would be won. And it has at least one ferry to another open island, or its counter would be zero. So the player can always move to an open island and never has to lose, and this holds for both players.
ways:
  - name: Rounds over all islands until nothing changes
    time: O(n × m)
    note: Easy to write. Up to about 3,000 islands.
  - name: A recursive function with memory
    time: O(n + m)
    note: Only right without circles. With circles, it runs forever or guesses.
  - name: Backwards with a queue and counters
    time: O(n + m)
    note: Handles circles, and finds the length of the game too.
tips:
  - If both players have different moves, a position also needs to say whose turn it is. Then use two nodes for each place.
  - Build the list of ferries backwards from the start. You never need the forward direction, only its count.
  - The words "one is enough" and "all of them" tell you which rule needs a counter.
twists:
  - change: How long does the game last, if the winner hurries and the loser waits?
    then: The queue finds the results in this order already. Store the number of rounds with each result.
  - change: The two players have their own ferry lines
    then: Use pairs of island and player as positions, and do the same.
  - change: Whoever is stuck wins
    then: Mark the last islands as won in place of lost. The rules for all others stay the same.
practice:
  name: Berzerk
  url: https://codeforces.com/problemset/problem/787/C
bug:
  hints:
    - In the samples, every lost island has only one ferry or none.
    - One ferry leads to an island where the other player wins. Do you have to take it?
  broken: 'else if (open[from]-- > 0) decide(from, "L")'
  fixed: 'else if (--open[from] === 0) decide(from, "L")'
  why: The broken line calls an island lost as soon as one of its ferries leads to a won island. But the player can choose another ferry, so all of them must be bad.
---
`n` islands are connected by `m` ferry lines. Each line goes in one direction only. Two players share one boat that stands at some island, and they take turns. In each turn, the player must take the boat along one ferry line to the next island. A player who cannot do this, because no line leaves the island, loses.

Both players play as well as possible. If they can win, they do. If they cannot, they try to go on forever, and then the game is a draw.

For each island, find out what happens if the boat starts there.

## Input

The first line has `n` and `m`. Each of the next `m` lines has two islands `a` and `b`, for a ferry line from `a` to `b`.

## Output

Print one line with `n` letters, one for each island in order. Print `W` if the player who moves first wins, `L` if this player loses, and `D` for a draw.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ m ≤ 200,000`
- No line leads from an island to itself, and no two lines are equal
