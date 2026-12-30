---
title: Rules for the goods train
level: hard
topic: dynamic-programming
added: 2026-12-30T13:30:00+06:00
summary: A short rule says which wagons a train may have, and a star means any number of them. Which trains follow the rule?
time: 2
memory: 256
samples: 2
notes:
  - The rule asks for a, then any number of b, then c, then one more wagon. The train abc has nothing for the last part, and in abdca the d fits nowhere.
  - A dot with a star stands for any wagons at all, and they do not have to be equal. But the train e has only one e, and the rule needs two.
hints:
  - Cut the rule into parts first. A part is one letter or dot, together with its star if it has one. Then no star is left alone.
  - When a part has a star, you cannot know how many wagons belong to it. For the beginning of a train and the first parts of the rule, ask only whether they fit together.
  - Look at the last wagon and the last part. With a star, either the part takes no wagon, or it takes this one and can still take more before it. Without a star, both go away together.
quiz:
  options: [greedy, two-pointers, stacks]
  tell: >-
    Taking as many wagons as possible for a star can be wrong, and trying all numbers repeats the same work. The question about two beginnings has only a few different answers to store.
thinking:
  limits: >-
    The rule has up to 1,000 characters and all trains together have 10,000 wagons. A table with one entry for each wagon and each part has 10,000,000 entries, which is fine.
  slow: >-
    Try each possible number of wagons for each star. With 20 stars, that can already take far too long.
  pattern: >-
    What happened in the front of the train does not matter later. It only matters how many wagons and how many parts are used up. So there is one small question for each pair of beginnings.
  build: >-
    Keep one row with an entry for each number of parts. The entry says whether the wagons so far fit exactly these parts. Before the first wagon, only parts with a star can be used up, because they may stay empty. Then make a new row for each wagon. For a part with a star, look at the entry on the left in the new row, which means that the part takes nothing more, and at the same place in the old row, which means that it takes this wagon. For a part without a star, look at the entry one place to the left in the old row.
  corners: >-
    A rule can begin with parts that stay empty, so the first row is more than one single yes. A dot with a star can take different wagons. The whole train has to fit, not only a part in the middle of it.
complexity:
  time: O(p × w)
  space: O(p)
  why: Here, p is the number of parts in the rule and w is the number of wagons in all trains. Each pair is looked at once, and only two rows are kept.
method:
  name: Table over two beginnings
  spot:
    - A text must fit a pattern
    - A sign can stand for any number of letters
    - Trying all numbers repeats the same work
  steps:
    - Cut the pattern into parts.
    - Ask for each beginning of the text and each beginning of the pattern whether they fit.
    - Fill in the row for the empty text with care.
    - For a star, join the cases of nothing more and one more.
  why: >-
    Look at a train and a rule that fit, and at the last part. If it has no star, it takes exactly the last wagon, so the rest of the train fits the rest of the rule. If it has a star, either it takes no wagon, and the whole train fits the rule without this part, or it takes the last wagon, and the train without it still fits the same rule. There is no third case. So each entry follows from entries that are already known.
ways:
  - name: Try all numbers for each star
    time: exponential
    note: Short to write, but it repeats the same questions again and again.
  - name: Table over two beginnings
    time: O(p × w)
    note: Safe for each rule, and one row is enough.
  - name: Walk through all possible places in the rule at once
    time: O(p × w)
    note: The same table, seen as a machine. With bits for the places, it is much faster.
tips:
  - Test a rule that begins with a star part, such as a*b with the train b. Many mistakes are in the first row.
  - Do not use the regular expressions of your language without care. They know this rule language, but some of them become very slow with many stars.
  - Join two equal star parts that follow each other. The rule stays the same, and the table gets smaller.
twists:
  - change: A plus means at least one wagon.
    then: Write a+ as aa*, and the rest stays as it is.
  - change: You want to know in how many ways the wagons can be given to the parts.
    then: Store numbers instead of yes and no, and add the two cases for a star.
  - change: A rule may have brackets and a star behind them.
    then: One row for parts is no longer enough. Build a machine with places and arrows, and follow all possible places at once.
practice:
  name: Regular Expression Matching
  url: https://leetcode.com/problems/regular-expression-matching/
bug:
  hints:
    - In both samples, the rule begins with a part that must have a wagon.
    - What should the first row say about parts that may stay empty?
  broken: pieces.forEach(() => before.push(false))
  fixed: pieces.forEach((piece, j) => before.push(before[j] && piece.length === 2))
  why: The broken line says that without a wagon, no part of the rule can be used up. But parts with a star may stay empty, also at the very beginning. With the rule a*b, the train b would get a no.
---
On a small railway, each day has a rule for its goods trains. The type of a wagon is a small letter, so a train is a word. A rule has these signs:

- a small letter stands for one wagon of this type
- `.` stands for one wagon of any type
- `*` belongs to the letter or dot in front of it, and means any number of such wagons, also none

With `.*`, the wagons may all have different types. A train follows the rule if the whole train fits the whole rule, from the first wagon to the last.

Which of the trains follow the rule of the day?

## Input

The first line has the rule. The second line has `q`, the number of trains. Each of the next `q` lines has one train.

The rule never starts with a star, and never has two stars side by side.

## Output

Print one line for each train, with `yes` or `no`.

## Limits

- the rule has from `1` to `1,000` characters
- `1 ≤ q ≤ 1,000`
- each train has at least one wagon, and all trains together have at most `10,000`
