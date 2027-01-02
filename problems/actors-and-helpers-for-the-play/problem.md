---
title: Actors and helpers for the play
level: hard
topic: bitmask-dp
added: 2027-01-02T14:18:00+06:00
summary: Give each role to one person, and choose k helpers from the others. How good can the play be?
time: 1
memory: 256
samples: 2
notes:
  - Person 3 plays the role, which gives 9 points. The persons 1 and 2 help, and they give 5 + 4 points. Together, this is 18.
  - Person 1 plays role 2 and gives 7 points, and person 2 plays role 1 and gives 6 points. Nobody has to help.
hints:
  - Suppose the actors are already chosen. Who should help?
  - So among all people who do not act, the best helpers are chosen. Sort everybody by how well they help. What can you say about a person who comes early in this order and does not act?
  - Go through the people in this order, and remember which roles are taken. How do you know then how many helpers there are already?
quiz:
  options: [greedy, matching, heaps]
  tell: >-
    There are only a few roles, so the set of taken roles is small. The many people can be handled one by one in a good order.
thinking:
  limits: >-
    There are up to 20,000 people, but at most 5 roles. So there are only 32 sets of roles, and for each person all sets can be updated.
  slow: >-
    Try all ways to give the roles to people, and then take the k best helpers from the rest.
  pattern: >-
    If the actors are known, the helpers are clear. With the people sorted by help, each one either acts, or helps if there is still a free place.
  build: >-
    Sort the people by their help points, best first. For each set of roles, keep the best total for the people so far. When person number i comes, there were i people before. If the set has s roles, then s of them act, and all others help as long as there are free places. So there are i - s helpers, or k if this is more. If there is still a place, the new person helps and adds the help points. Or the person takes one of the roles, and this gives a set with one role more. Go through the sets from large to small, so that the same person is not used twice.
  corners: >-
    The number of helpers so far depends on the number of taken roles, and not only on i. A set can have more roles than there were people, and then it is impossible. It can be best to let a very good helper act. With k = 0, nobody helps.
complexity:
  time: O(n × 2ᵖ × p)
  space: O(2ᵖ)
  why: For each person and each set of roles, all p roles are tried as the new one.
method:
  name: Sort by the easy choice, sets for the hard one
  spot:
    - A few special places and many equal ones
    - The equal places just take the best of the rest
    - Each person is used at most once
  steps:
    - Sort by the value for the equal places.
    - Keep the best total for each set.
    - Count the equal places from the number of people.
    - Either fill a role or an equal place.
  why: >-
    Look at a best choice. If the actors are fixed, the helpers must be the k best among the others, because otherwise you could swap two people and would not lose. In the sorted order, these are the first k people who do not act. So each person who does not act helps exactly if fewer than k people before them do not act. This number is i minus the number of actors before person i, and the number of actors is the size of the set. So the set of taken roles and the place i tell everything that matters for the future. The method tries for each person all free roles and the other choice, so it finds the best total.
ways:
  - name: All actors, then the best helpers
    time: O(nᵖ × n)
    note: Good for testing with about 8 people.
  - name: Sets of roles
    time: O(n × 2ᵖ × p)
    note: At most 3,200,000 steps.
  - name: Only the useful people
    time: O(n × p + p × k × 2ᵖ)
    note: For each role, people far down in the order matter only if they are among the p best for this role. So most of them can be dropped.
tips:
  - If a part of the choice is clear once the rest is fixed, sort by it and make it automatic.
  - Ask what you can compute from the other numbers. Here, the number of helpers follows from the place and the set.
  - Walk through the sets from large to small if the table is changed in place.
twists:
  - change: Helpers are not needed, but everybody who does not act costs money.
    then: Start with the costs of all people, and give them back for each actor. The order does not matter then.
  - change: Each role needs two people.
    then: Use the digits 0, 1 and 2 for each role, so there are 3ᵖ situations.
  - change: There are two kinds of helpers.
    then: Sorting by one value is not enough any more. Keep the number of helpers of one kind as well.
practice:
  name: Team Building
  url: https://codeforces.com/problemset/problem/1316/E
bug:
  hints:
    - In the samples, nobody who helps well gets a role.
    - Let the best helper also be the best actor for the only role, and choose one helper. Who should help then?
  broken: 'const helps = i < k ? person.help : 0'
  fixed: 'const helps = i - size[set] < k ? person.help : 0'
  why: If some of the first people act, there are free places for later ones. The broken line only lets the first k people help.
---
A village puts on a play. There are `p` roles, and `n` people want to take part. You also need `k` helpers behind the stage.

For each person, you know how many points they bring as a helper. You also know for each role how many points they bring if they play it.

Each role must be played by exactly one person. Exactly `k` other people are helpers. Nobody can have two jobs, and the rest of the people only watch.

What is the largest possible sum of points?

## Input

The first line has `n`, `p` and `k`. Then `n` lines follow with `p + 1` numbers each. The first number is the points of this person as a helper. The others are the points for role 1, role 2 and so on.

## Output

Print the largest sum of points.

## Limits

- `1 ≤ n ≤ 20,000`
- `1 ≤ p ≤ 5`
- `0 ≤ k` and `p + k ≤ n`
- all points are from `0` to `1,000,000`
