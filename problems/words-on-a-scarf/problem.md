---
title: Words on a scarf
level: hard
topic: tries
added: 2026-12-29T18:17:00+06:00
summary: Thousands of letters are knitted into a scarf. How often does each word of a long list appear on it?
time: 3
memory: 512
samples: 2
notes:
  - The word she appears once, and the word he is inside it. The word hers does not appear.
  - The word aa appears at three places, although they overlap.
hints:
  - Put all words into a trie and walk along the scarf. This finds all words that begin at one place. But then you must start again at the next letter. What do you already know at this moment?
  - If you cannot go on in the trie, the letters read so far still have an ending that may be the beginning of another word. So give each node a link to the longest such ending that is also in the trie.
  - Walk along the scarf only once, and count how often you are at each node. At the end, pass these numbers along the links, from the long nodes to the short ones. The number at the last node of a word is its answer.
quiz:
  options: [heaps, binary-search, matching]
  tell: >-
    Many words are searched in one text at the same time, and they share their beginnings.
thinking:
  limits: >-
    The scarf has up to 200,000 letters, and all words together have as many. So one walk along the scarf is fine, but not one walk for each word.
  slow: >-
    Search the scarf once for each word. With 50,000 words, this makes 10 billion steps.
  pattern: >-
    One search with a prefix table never goes back in the text. The same works for many words, if the table is built on a trie. This is known as the Aho-Corasick algorithm.
  build: >-
    Put all words into a trie, and note the last node of each word. Then go through the nodes level by level. The link of a child is found by going from the link of its parent with the same letter. If a node has no child for a letter, let it point to where its link would go. Now each node has a next node for each letter. Walk along the scarf and count the visits. Then go through the nodes from the deepest level to the first one, and add the count of each node to the count of its link.
  corners: >-
    The same word can be twice in the list, so store the last node for each word, and not one word for each node. The counts must be passed on from the deepest nodes first. The children of the root have a link to the root, and not to themselves.
complexity:
  time: O((n + m) × a)
  space: O(m × a)
  why: Here m is the length of all words together, and a is the size of the alphabet. The walk itself takes n steps.
method:
  name: A trie with links
  spot:
    - Many words are searched in one text
    - Words can overlap or lie inside each other
    - Texts must be built that avoid certain words
  steps:
    - Put all words into a trie.
    - Give each node a link to its longest ending in the trie, level by level.
    - Fill in the missing steps with the help of the links.
    - Walk through the text once, and collect the results along the links.
  why: >-
    After each letter, you are at the longest ending of the text that is the beginning of some word. All words that end at this letter are endings of this node, so they lie on its chain of links. To follow the chain at each letter would be slow. But the order does not matter for counting. So each node first collects its own visits, and passes them on once at the end. A node only gets numbers from deeper nodes, so its count is complete when its turn comes.
ways:
  - name: One search for each word
    time: O(n × k)
    note: With a prefix table for each word. Fine for a few words.
  - name: Rolling hash for each length
    time: O(n × number of lengths + m)
    note: The words have at most about 630 different lengths here. Often fast enough.
  - name: A trie with links
    time: O((n + m) × a)
    note: Reads the text once. It can also handle a text that is still growing.
  - name: A suffix automaton of the scarf
    time: O((n + m) × a)
    note: Better if the text is fixed and new words keep coming.
tips:
  - Draw the trie for he, she and hers, with all links. That picture explains the whole method.
  - A list with all nodes in the order of their levels is useful twice. Use it forwards for the links, and backwards for the counts.
  - Fill in the missing steps once. Then the walk along the text needs no inner loop.
twists:
  - change: At how many places of the scarf does at least one word end?
    then: Mark each node that is a word or whose link is marked, and count the letters after which you stand on a marked node.
  - change: How many texts with 100 letters contain none of the words?
    then: Count the walks with 100 steps through all nodes that are not marked.
  - change: Which word appears first?
    then: Stop at the first marked node, and follow the links to a word.
practice:
  name: Counting Patterns
  url: https://cses.fi/problemset/task/2103
bug:
  hints:
    - In the samples, no count has to pass through more than one link.
    - The words are abc, bc and c. The scarf shows abc once. In which order must the counts move?
  broken: 'for (const node of order) {'
  fixed: 'for (const node of order.reverse()) {'
  why: The broken line starts with the short nodes. They pass on their counts before the longer ones have given theirs, so something gets lost on the way.
---
A long scarf has a row of small letters knitted into it. You have a list of `k` words.

How often does each word appear on the scarf? A word appears wherever its letters stand directly one after another. The places can overlap.

## Input

The first line has the letters on the scarf. The second line has `k`. Each of the next `k` lines has one word.

## Output

For each word, print how often it appears, on its own line.

## Limits

- the scarf has from `1` to `200,000` letters from `a` to `z`
- `1 ≤ k ≤ 100,000`
- each word has at least one letter from `a` to `z`, and all words together have at most `200,000` letters
