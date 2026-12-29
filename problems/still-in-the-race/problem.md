---
title: Still in the race
level: hard
topic: network-flow
added: 2026-12-30T01:20:00+06:00
summary: The season is not over yet. Which teams can still finish in first place, if all other games go their way?
time: 2
memory: 256
samples: 2
notes:
  - Team 4 can get to 9 wins, and nobody has more than 8 now. But the first two teams still play each other three times. Together they will have 19 wins, so one of them gets at least 10.
  - Everything is still open. If each team wins one game, all three share the first place.
hints:
  - Look at one team at a time. Which results of its own games are the best for it? After that, how many wins may each other team have at most?
  - Now you must give away all games between the other teams. Each game brings one win to one of its two teams, and no team may get more wins than it has room for. What does this remind you of?
  - Let the games flow. They run from a start to the pair of teams that play, from there to one of the two teams, and from each team to the end, with its room as the limit. If all games can get through, the team is still in the race.
quiz:
  options: [heaps, strings, two-pointers]
  tell: >-
    Many small things must be handed out, each one to one of two places, and all places have limits. No order of handing them out is clearly the best.
thinking:
  limits: >-
    There are up to 20 teams, so there are up to 171 pairs between the others, with up to 50 games for each. All possible results are far too many, but a network with about 200 points is small.
  slow: >-
    Try all numbers of wins for each pair of teams, and check if somebody gets ahead.
  pattern: >-
    Giving away games with limits for each team is a flow. If the largest flow carries all games, there is a way to give them away. If not, there is none.
  build: >-
    For team x, let it win all its games, and call the result its best. If some other team already has more wins, x is out. Otherwise, build a network. An edge leads from the start to each pair, with the number of their games as the limit. From each pair, an edge leads to both teams, without a limit. From each team, an edge leads to the end, with the limit best minus its wins. Compute the largest flow, and compare it with the number of games.
  corners: >-
    A shared first place is good enough, so another team may have exactly as many wins as x. Games of x itself do not belong into the network. With only one team, it always wins. If no games are left, just compare the wins.
complexity:
  time: O(n × F × n²)
  space: O(n²)
  why: For each of the n teams, there is one flow in a network with O(n²) edges. F is the number of ways that the search finds. It stays small, because most ways fill up an edge.
method:
  name: Give things away with a flow
  spot:
    - Each item goes to one of a few places
    - Each place has room for a limited number of items
    - The question is if everything fits
  steps:
    - Fix the best case for the one you ask about.
    - Turn what is left into items, places and limits.
    - Compute the largest flow.
    - Everything fits if the flow carries all items.
  why: >-
    If x can still be first, take such an end of the season. If x wins even more of its own games there, this never hurts x. So we may let x win all of them. The other results give away each game to one of its teams, and no team goes over its limit, so they are a flow that carries all games. The other way round, a flow with whole numbers that carries all games tells us who wins each of them. All limits are whole numbers, so such a flow exists whenever the largest flow is big enough.
ways:
  - name: Try all results
    time: exponential
    note: Good for checking with four or five teams.
  - name: Look at all groups of teams
    time: O(n × 2^n)
    note: A team is out exactly if some group of others has too many wins in total, with all games inside the group. Good for up to about 20 teams.
  - name: Largest flow for each team
    time: O(n × F × n²)
    note: Also works for many more teams.
tips:
  - A group of teams that is too strong together is a short proof that you can show to anyone. You find it at the cheapest cut of the network.
  - If a team is out, all teams with a smaller or equal best result are out as well. So you do not have to check every team.
  - Draw the network for three teams before you write any code.
twists:
  - change: A game can also be a draw, and then both teams get one point. A win brings two.
    then: Then each game carries two points, and the pair can split them in any way. The network stays the same with doubled limits.
  - change: Which teams can still finish in the first two places?
    then: Now one other team may be ahead of x. Try each team for this place, and give it no limit.
  - change: The team must be alone in first place.
    then: Lower the limit of all others by one.
practice:
  name: (un)Fair Play
  url: https://open.kattis.com/problems/unfairplay
bug:
  hints:
    - In the samples, no team has exactly as many wins now as another one can get at best.
    - Another team already has 5 wins and no more games. You can also get to 5. Are you out?
  broken: 'if (wins.some((count) => count >= best)) return false'
  fixed: 'if (wins.some((count) => count > best)) return false'
  why: The broken line gives up if some team already has as many wins as this team can get. But a shared first place is allowed.
---
In a league, `n` teams play against each other. Each game has a winner, and nobody ever plays a draw. At the end of the season, the team with the most wins is in first place. If several teams have the most wins, they share the first place, and all of them are happy.

You know how many wins each team has now, and how many games each pair of teams still has to play.

Which teams can still finish in first place, alone or together with others?

## Input

The first line has `n`. The second line has the number of wins of each team. Then there are `n` lines with `n` numbers each. Number `j` in line `i` says how many games the teams `i` and `j` still play against each other.

## Output

Print how many teams can still finish in first place. On the second line, print these teams, from small to large.

## Limits

- `1 ≤ n ≤ 20`
- each team has from `0` to `1,000` wins now
- each pair of teams has from `0` to `50` games left, and no team plays against itself
