---
title: Ropes of one length
level: hard
topic: matching
added: 2027-01-02T17:12:00+06:00
summary: Tie k ropes between trees and poles, each used once. How short can the longest rope be?
time: 2
memory: 256
samples: 2
notes:
  - Tie tree 1 to pole 2 with the distance 2, and tree 2 to pole 1 with the distance 3. The longest one counts, so the answer is 9.
  - One rope is enough here. The best pair is tree 1 and pole 1, with 3 × 3 + 4 × 4 = 25.
hints:
  - Suppose somebody tells you the length of the ropes. How can you find out if k ropes are possible with it?
  - With a fixed length, some pairs are allowed and the others are not. Each tree and each pole may be used once. Which known question is this?
  - If a length works, a longer one works too. How does this help you to find the shortest one with few tests?
quiz:
  options: [binary-search, greedy, geometry]
  tell: >-
    Things of two kinds are joined in pairs, and each thing may be used only once. A choice that looks good can block another pair.
thinking:
  limits: >-
    There are up to 150 trees and 150 poles, so there are at most 22,500 different distances. Testing all of them is too slow, but halving needs only about 15 tests.
  slow: >-
    Try all ways to give different poles to some of the trees.
  pattern: >-
    The smallest possible largest value is asked. So guess the value, and turn the question into yes or no.
  build: >-
    Compute all squared distances, and sort them. For one of them as the limit, allow all pairs that are not farther apart. Then find the largest number of pairs. For each tree, look for an allowed pole. If the pole is free, take it. If it is used, ask its tree to move to another pole, and this tree may ask the next one. If at least k trees have a pole at the end, the limit is large enough. Halve the list of distances until you find the smallest limit that works.
  corners: >-
    Only k ropes are needed, not one for each tree. The squared distance is asked, so no square roots are needed. In one search, ask each pole only once, because otherwise trees could ask each other forever.
complexity:
  time: O(a² × b × log(a × b))
  space: O(a × b)
  why: Here a and b are the numbers of trees and poles. One test starts a search for each tree, and a search looks at each pair at most once.
method:
  name: Guess the limit, then pair up
  spot:
    - The largest used value should be small
    - Pairs between two groups
    - Each item is used at most once
  steps:
    - Sort all possible values.
    - Guess one in the middle as the limit.
    - Find the largest pairing below it.
    - Keep the half that can hold the answer.
  why: >-
    The longest rope of a best plan is one of the distances, so only these values have to be tested. If k ropes are possible with some limit, the same ropes are allowed with any larger limit. So the answers of the tests are first always no and then always yes, and halving finds the border. Is a single test right? Suppose there is a larger pairing than the present one. Lay both on top of each other. They form chains in which the ropes of both plans take turns. In at least one chain, the larger plan has one rope more, and this chain begins at a tree without a pole and ends at a free pole. This is exactly the kind of chain that the search finds, and each tree on it moves to the next pole. So if no search finds a chain, the pairing is as large as possible.
ways:
  - name: Try all plans
    time: O(b to the power a)
    note: Good for testing with up to 6 trees.
  - name: Guess and pair up
    time: O(a² × b × log(a × b))
    note: In practice much faster, because most searches are short.
  - name: Add the pairs from short to long
    time: O(a² × b²)
    note: After each new pair, look for one more chain. Stop as soon as k ropes are tied. It needs no guessing, but more searches.
tips:
  - If the largest value should be as small as possible, guess it and test.
  - Halve over the list of values that can really be the answer.
  - Work with squared distances as long as you only compare them.
twists:
  - change: The sum of all rope lengths should be as small as possible.
    then: Then single pairs have prices, and you need the cheapest pairing. This is the Hungarian method.
  - change: A pole can hold up to 3 ropes.
    then: Let a pole keep a list of up to 3 trees, and ask each of them to move if it is full.
  - change: The shortest rope should be as long as possible.
    then: Turn the test around. Allow only pairs that are at least as far apart as the guess.
practice:
  name: Weird Fence
  url: https://onlinejudge.org/external/112/11262.pdf
bug:
  hints:
    - In the samples, no tree ever has to give its pole to another tree.
    - Put trees at 4 and at -3 on a line, and poles at 0 and at 10. Which pole does the first tree take if both are allowed?
  broken: 'if (treeAt[pole] === -1) {'
  fixed: 'if (treeAt[pole] === -1 || findPole(treeAt[pole])) {'
  why: The first tree takes a pole that the second one needs. The broken line never asks it to move, so it finds fewer pairs than possible.
---
For a summer camp, you want to tie `k` ropes in a garden. Each rope goes from a tree to a pole. At most one rope can be tied to each tree and to each pole.

The shop sells only ropes of one length, so all ropes that you buy are equally long. A rope may be longer than the distance from its tree to its pole, but never shorter.

What is the smallest length that is enough? To avoid roots, print the square of this length.

## Input

The first line has `a`, `b` and `k`. Then `a` lines follow with `x` and `y`, the places of the trees. Then `b` lines follow with the places of the poles.

## Output

Print the square of the smallest rope length.

## Limits

- `1 ≤ a, b ≤ 150`
- `k` is at least `1`, and not larger than `a` or `b`
- `x` and `y` are from `-10,000` to `10,000`
