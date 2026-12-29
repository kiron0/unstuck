---
title: Names in the mosaic
level: hard
topic: tries
added: 2026-12-30T00:20:00+06:00
summary: An old floor is made of tiles with letters. Which names of a long list are hidden in it?
time: 3
memory: 256
samples: 2
notes:
  - For lena, start at the l in the corner, and go down, right and up. For nela, start at the n. For leo, there is no o beside the e that is next to the l.
  - Both anna and naan go once around the floor. Each a has only one n beside it, so nana would need the same tile twice.
hints:
  - You could trace each name on its own. Two names can begin with the same five letters. How often do you walk the same tiles then?
  - Turn it around. Start at a tile, and walk on as long as some name begins with the letters so far. How do you check this quickly for all names at once?
  - Put all names into a trie. While you walk over the floor, walk down the trie with the same letters. If there is no branch for the next letter, turn back. If a name ends here, note it.
quiz:
  options: [binary-search, union-find, geometry]
  tell: >-
    There are many words, and the same letters are read for all of them. Common beginnings should be handled only once.
thinking:
  limits: >-
    The floor has up to 144 tiles, but there are up to 10,000 names with up to 10 letters. A single name can already have many thousands of traces.
  slow: >-
    Trace each name from each tile. In the worst case, this is about a million steps for one name, and 10,000 names need them again and again.
  pattern: >-
    Many words are searched in the same place. A trie joins all common beginnings, so one walk tests all names together.
  build: >-
    Build a trie of all names, and write the number of a name at the place where it ends. Start at each tile with the root of the trie. A step onto a tile is also a step down the trie. Note a name if one ends here, mark the tile as used, try all four neighbours, and take the mark back. After that, cut off places of the trie that have no branches left, because all names there are found.
  corners: >-
    One name can be the beginning of another one, so do not stop when you have found a name. A name can be hidden in several ways, but it counts once. A tile may be used only once in a trace, so mark it before you go on, and take the mark back when you leave.
complexity:
  time: O(s + t)
  space: O(s)
  why: Here s is the number of letters in all names, and t is the number of traces with up to 10 tiles. On a floor with 144 tiles, there are at most about four million, no matter how many names there are.
method:
  name: One walk for all words
  spot:
    - Many words are searched in the same grid or text
    - Words share their beginnings
    - A search for each word repeats the same steps
  steps:
    - Put all words into a trie.
    - Walk through the grid and down the trie at the same time.
    - Turn back as soon as the trie has no branch.
    - Cut off branches in which everything is found.
  why: >-
    Each trace of tiles spells one text, and this text leads to at most one place in the trie. If there is such a place, some name begins with these letters, so it is worth going on. If there is none, no longer trace can spell a name either, so nothing is lost by turning back. A place is cut off only if all names behind it are already noted. So the walk still finds every name.
ways:
  - name: Trace each name alone
    time: O(n × t)
    note: Good for a few names, or if you want to know how often each one appears.
  - name: A set of all beginnings
    time: O(s + 10 × t)
    note: Walk over the floor and look up the letters so far. Simple, but you build a new text in each step.
  - name: A trie and one walk
    time: O(s + t)
    note: One step in the trie for each step on the floor. With cutting, it gets faster while it runs.
tips:
  - Save the number of the name in the trie, not only a mark. Then you do not have to put the letters together again.
  - Look up the branch before you step onto the tile. This is one check for border, used tile and wrong letter, if used tiles have no letter.
  - Before you search for a name, count its letters. If the floor has too few of one of them, you can leave the name out.
twists:
  - change: You can also step diagonally.
    then: Try eight neighbours. All the rest stays the same, but there are many more traces.
  - change: The names run only in straight lines.
    then: Then each line is a text. Search for all names in it at once, with a trie that has links for failed starts.
  - change: How many points is the best single name worth?
    then: Save the points at the end of each name, and keep the largest value that you find.
practice:
  name: Word Search II
  url: https://leetcode.com/problems/word-search-ii/
bug:
  hints:
    - In the samples, no name is the beginning of another one.
    - The list has both ann and anna. What happens after you have found the shorter one?
  broken: 'if (node.name) return found.add(node.name)'
  fixed: 'if (node.name) found.add(node.name)'
  why: The broken line turns back after each name that it finds. A longer name that begins with the same letters is never reached.
---
In an old house, the floor is a mosaic with `R` rows and `C` columns. Each tile shows one letter. People say that the names of all former owners are hidden in it.

A name is hidden in the floor if you can trace it with your finger. You start on any tile, and for each next letter you move to a tile above, below, to the left or to the right. You cannot use the same tile twice for one name. Different names can share tiles.

You have a list of `n` names. Which of them are in the floor?

## Input

The first line has `R`, `C` and `n`. Then there are `R` lines with the letters of the floor. Each of the next `n` lines has one name.

## Output

Print how many names are hidden in the floor. On the second line, print their places in the list, from small to large. If there is none, print only `0`.

## Limits

- `1 ≤ R, C ≤ 12`
- `1 ≤ n ≤ 10,000`
- each name has from `1` to `10` letters, and no name is in the list twice
- all letters are from `a` to `z`
