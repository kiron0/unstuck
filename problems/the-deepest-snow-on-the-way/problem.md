---
title: The deepest snow on the way
level: hard
topic: segment-trees
added: 2026-12-30T10:20:00+06:00
summary: Snow falls and melts at the huts of a mountain. For each hike, say how deep the snow is at its worst place.
time: 2
memory: 256
samples: 2
notes:
  - The first hike goes over huts 2, 1, 3 and 4, and the snow is deepest at hut 3. Then hut 3 is cleared, and hut 1 is the worst place. The last hike goes over 4, 3 and 5.
  - Each hike starts and ends at the only hut. After the snow has melted, the answer is 0.
hints:
  - If all huts were in one long row, you would know what to do. A segment tree gives the largest value of a stretch and can change one value. How can you cut the mountain into rows?
  - From each hut, go on to the branch with the most huts and call it the main branch. This makes long chains. How often can you change from one chain to another on the way down?
  - Each change leads into a branch with at most half of the huts, so there are only about log n changes. Put all chains one after another into one segment tree. For a hike, always lift the end whose chain starts lower, until both ends are in the same chain.
quiz:
  options: [greedy, two-pointers, tries]
  tell: >-
    Single values change, and between the changes you need the largest value of a stretch. The stretch is a way in a tree, so it must first be cut into a few pieces of a row.
thinking:
  limits: >-
    With up to 100,000 huts and 100,000 events, walking along each hike can take 10 billion steps. Each event may only need a few hundred steps.
  slow: >-
    Note the hut above each hut. For a hike, lift both ends step by step until they meet, and keep the largest depth. In a long valley, each hike takes n steps.
  pattern: >-
    Largest values with changes ask for a segment tree, but this works on a row. So cut the tree into chains in such a way that every hike uses only a few of them.
  build: >-
    Hang the tree up at hut 1 and count the huts below each hut. The largest branch goes on with the chain, and each other branch starts a new chain. Give the huts of a chain places next to each other in the segment tree. For a hike, compare the tops of the two chains. Take the stretch from the lower top to the hut in this chain, and go on at the hut above the top. When both ends are in the same chain, take the stretch between them.
  corners: >-
    Compare the depth of the tops and not the depth of the huts themselves. In the last chain, either end can be the higher one. A hike can start and end at the same hut. The tree can be a long line, so avoid deep recursion.
complexity:
  time: O((n + q log n) log n)
  space: O(n)
  why: A hike uses at most about 2 × log n chains, and each of them needs one question to the segment tree.
method:
  name: Heavy chains
  spot:
    - Questions about ways in a tree
    - Values change between the questions
    - You know a structure that solves it for a row
  steps:
    - Count the size of each branch.
    - Let the largest branch go on with the chain.
    - Give each chain places next to each other.
    - For a way, lift the end with the lower top, chain by chain.
  why: >-
    If you go down into a branch that is not the largest one, this branch has at most half of the huts of the branch you come from. So on the way from the root to any hut, this can happen at most log n times, and the way touches at most log n + 1 chains. Lifting the end with the lower top is always right, because the other end cannot be in this chain, and the place where both ways meet cannot be below its top. So each stretch that is taken lies fully on the hike, and together they cover all of it.
ways:
  - name: Walk along each hike
    time: O(n × q)
    note: Very short, and even fast if the tree is flat.
  - name: Heavy chains and a segment tree
    time: O(q × log² n)
    note: In practice, most hikes use very few chains, so it is fast.
  - name: Jumps of doubled length
    time: O(q × log n)
    note: Keep the largest value for jumps of 1, 2, 4 and more huts. This is good if no value ever changes.
tips:
  - Give the chain places in one array for the whole tree. Then one segment tree is enough for all chains.
  - Test with a long line whose huts are numbered at random. Mistakes with the order inside a chain show up there.
  - If a sum is asked and not the largest value, ranges of the Euler tour with a Fenwick tree are easier. They do not work for the largest value, because you cannot take a value away again.
twists:
  - change: The snow lies on the trails and not at the huts.
    then: Store the depth of each trail at its lower hut. In the last chain, leave out the higher end.
  - change: It snows the same amount on a whole hike.
    then: Use a segment tree that can add to a stretch, and update the same stretches that a question would read.
  - change: All events are known and no depth ever changes.
    then: Add the huts from little to much snow, or use jumps of doubled length.
practice:
  name: Path Queries II
  url: https://cses.fi/problemset/task/2134
bug:
  hints:
    - In the samples, huts with small numbers are always closer to hut 1.
    - The huts are in a line in the order 1, 4, 3 and 2. You hike from 2 to 3. Which of them comes first in the chain?
  broken: 'if (a > b) [a, b] = [b, a]'
  fixed: 'if (place[a] > place[b]) [a, b] = [b, a]'
  why: The broken line compares the numbers of the huts and not their places in the chain. If the higher hut has the larger number, the stretch runs backwards and is empty.
---
There are `n` huts on a mountain, joined by `n - 1` trails, so there is exactly one way between any two of them. At each hut, somebody measures how deep the snow is.

During the day, two kinds of news come in. Either the depth at one hut has changed, or somebody wants to hike from one hut to another. For each hike, you want to say how deep the snow is at the worst hut on the way. The first and the last hut count too.

## Input

The first line has `n` and `q`. The second line has the depth at huts `1` to `n`. Each of the next `n - 1` lines has two huts that are joined by a trail. Each of the next `q` lines has one event.

- `1 h d` means that the depth at hut `h` is now `d`.
- `2 a b` means that somebody hikes from hut `a` to hut `b`.

## Output

For each hike, print the largest depth on the way on its own line. There is at least one hike.

## Limits

- `1 ≤ n, q ≤ 100,000`
- each depth is from `0` to `1,000,000,000`
