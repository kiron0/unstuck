---
title: No name inside another name
level: hard
topic: matching
added: 2027-01-02T14:14:00+06:00
summary: Keep as many names as possible so that no name is a part of another one that you keep.
time: 1
memory: 256
samples: 2
notes:
  - The name "ann" is a part of "anna", and "anna" is a part of "annabel". So you can keep only one of these three. Together with "rose", you have 2 names.
  - No name is a part of another one, so you can keep both.
hints:
  - Draw an arrow from each name to each name that is a part of it. If "anna" is a part of "annabel" and "ann" is a part of "anna", what do you know about "ann" and "annabel"?
  - Suppose you find a chain of names, where each one is a part of the one before it. How many names of this chain can you keep?
  - So if you split all names into as few chains as possible, you get an upper limit. Can you always reach it? And how do you find the fewest chains?
quiz:
  options: [graphs, strings, greedy]
  tell: >-
    The largest group without any relation is as large as the smallest number of chains. And the fewest chains come from the most pairs.
thinking:
  limits: >-
    There are up to 200 names, so nobody can try all groups. But there are only 40,000 ordered pairs of names, and each pair can be checked.
  slow: >-
    Try each group of names, and check all pairs in it.
  pattern: >-
    If a name is inside a second one, and the second one is inside a third one, then the first one is inside the third one. So the names form an order, like dolls inside dolls.
  build: >-
    For each pair of different names, check if one is a part of the other one. Now take each name two times, once on the left side and once on the right side. Link the left copy of a name with the right copies of all names that are parts of it. Find the largest number of pairs in this network, where each copy is used at most once. Each pair joins two chains into one. So the fewest chains are n minus the number of pairs, and this is also the answer.
  corners: >-
    The part can be anywhere in the name, not only at its beginning. All names are different, so no two names are parts of each other. Each name is on both sides of the network, and both copies can be used.
complexity:
  time: O(n³)
  space: O(n²)
  why: Each of the n searches looks at no more than n × n links. Checking the names takes less time.
method:
  name: Largest free group by fewest chains
  spot:
    - Some items exclude each other
    - The relation works like an order
    - The largest group without related items is wanted
  steps:
    - Find all related pairs.
    - Put each item on both sides.
    - Find the most pairs.
    - The answer is items minus pairs.
  why: >-
    Let p be the largest number of pairs. The pairs split the names into n - p chains. Any two names of a chain are related, so you can keep at most one name of each chain. This means that n - p is an upper limit. Now look for a group of this size. In a network with two sides, there are always p copies that touch every link, by the theorem of Dénes Kőnig. These p copies belong to at most p names. Take all other names, and there are at least n - p of them. If two of them were related, there would be a link between their copies, and no chosen copy would touch it. This is impossible, so this group is good. Both numbers meet, and the answer is exactly n - p. This result is known as the theorem of Dilworth.
ways:
  - name: All groups
    time: O(2ⁿ × n²)
    note: For up to about 15 names. Good for testing.
  - name: Chains of partners
    time: O(n³)
    note: One search for each name. In practice, it is much faster.
  - name: Searches in layers
    time: O(n² × √n)
    note: Only needed for a few thousand names.
tips:
  - If the relation is an order, the largest group without related items is the smallest number of chains.
  - For the fewest chains, put each item on both sides and look for the most pairs.
  - Check that the relation can be passed on. If not, you first have to add all links that follow from others.
twists:
  - change: You also want to know which names to keep.
    then: Find the copies that touch all links, as in the proof. Then keep each name with no such copy.
  - change: Each name has a value, and the total value should be as large as possible.
    then: Use a flow instead of pairs, where each name can be used as often as its value.
  - change: You want the longest chain of names inside names.
    then: This is much easier. Sort by length, and keep the longest chain that ends with each name.
practice:
  name: Birthday
  url: https://codeforces.com/problemset/problem/590/E
bug:
  hints:
    - In the samples, a name can only be found at the beginning of another one.
    - Try the names "ann" and "joann". Can you keep both?
  broken: 'if (i !== j && name.startsWith(other)) inside[i].push(j)'
  fixed: 'if (i !== j && name.includes(other)) inside[i].push(j)'
  why: A name can be anywhere inside another one. The broken line only finds it at the beginning.
---
You have a list of `n` different names for your new boat company. Each boat should get its own name.

But there is a rule in the harbour. No name may be a part of another name, because this is confusing on the radio. For example, `ann` and `joanna` cannot both be used, because the letters `ann` stand side by side inside of `joanna`.

How many names can you keep at most?

## Input

The first line has `n`. Then `n` lines follow with one name each.

## Output

Print the largest number of names.

## Limits

- `1 ≤ n ≤ 200`
- each name has from 1 to 30 small letters
- all names are different
