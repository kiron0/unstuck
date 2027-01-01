---
title: A name cut from old signs
level: hard
topic: dynamic-programming
added: 2027-01-02T01:18:00+06:00
summary: Cut letters from old signs and make a name, going only from left to right. How many ways are there?
time: 1
memory: 256
samples: 2
notes:
  - The "h" and the "i" are both on the second sign, in the columns 1 and 2. The first sign has a second "h" in column 1, which fits with the same "i". In column 3, there is another "i" on the first sign. So there are 2 × 2 = 4 ways.
  - Only the "o" in column 2 of the first sign has an "m" to the right of it. This "m" is in column 3 of the second sign.
hints:
  - All signs are as wide as each other. When you have used a column, all columns up to there are gone on every sign. So which two numbers say where you are?
  - Look at one column. You either use no letter from it, or exactly one letter for the next place of the name. How many signs have the right letter there?
  - Count the letters of each column first. Then keep for each beginning of the name the number of ways so far. In which order must these numbers be updated for one column?
quiz:
  options: [backtracking, strings, hashing]
  tell: >-
    Each column is skipped or used for the next letter. The number of ways depends only on the column and on how much of the name is done.
thinking:
  limits: >-
    There can be 1,000 signs with 1,000 letters each, and the name can have 1,000 letters. A table with a row for each column and an entry for each beginning of the name has 1,000,000 entries. So each entry may take only a few steps, and the signs must be counted before.
  slow: >-
    For each letter of the name, try all later columns on all signs.
  pattern: >-
    It does not matter from which sign a letter comes. Only the number of signs with this letter in the column counts.
  build: >-
    Keep the number of ways for each beginning of the name. The empty beginning has 1 way. For each column, count how often each letter is there. Then go through the beginnings from long to short. For a beginning that ends with the letter x, add the ways of the beginning without x times the number of signs with x in this column. At the end, the entry for the whole name is the answer.
  corners: >-
    If the name is longer than the signs, there is no way. One column must not be used for two letters, so the order from long to short is important. Two ways are different if a letter comes from another sign, even if it looks the same. Take the remainder after each step.
complexity:
  time: O(w × (n + m))
  space: O(m)
  why: Here w is the width of the signs, and m is the length of the name. For each column, all signs are counted once, and all beginnings are updated once.
method:
  name: Take or skip, with counts in place of items
  spot:
    - Ways must be counted
    - You go through positions in one direction
    - Many items at a position are equal for you
  steps:
    - Count equal items at each position.
    - Keep the ways for each beginning of the goal.
    - Update from long to short.
    - Read the entry for the whole goal.
  why: >-
    Look at the ways to make the first i letters with the first c columns. Either column c is not used, and then these are the ways with c - 1 columns. Or it is used, and then it must give letter i, because the letters go from left to right. The first i - 1 letters come from the columns before, and for the last letter, each sign with the right letter is a choice of its own. So the two numbers are multiplied. These cases do not overlap, and there are no others. In the loop from long to short, the entry for i - 1 still holds the value from before this column, so no column is used twice.
ways:
  - name: Try all choices
    time: far too much
    note: For a short name and a few signs. Good for testing.
  - name: Table without counting first
    time: O(w × n × m)
    note: The same table, but each entry goes through all signs. This is 1,000 times slower.
  - name: Count each column, then one row of the table
    time: O(w × (n + m))
    note: The row is updated in place, so little memory is needed.
tips:
  - If items differ only in a way that does not matter for what follows, count them and multiply.
  - When you update one row of a table in place, ask if an entry needs the old or the new value of its neighbour. This gives the direction of the loop.
  - Begin with the empty goal. It has exactly one way.
twists:
  - change: The signs have different widths.
    then: Count each column only over the signs that are wide enough. Nothing else changes.
  - change: A column may be used for several letters, if they come from different signs.
    then: Now the signs in one column matter, and the simple product is wrong. For equal letters in a row, the number of choices goes down by one each time.
  - change: The fewest signs should be used.
    then: The number of ways does not help any more. This is a much harder question about choosing sets.
practice:
  name: Number of Ways to Form a Target String Given a Dictionary
  url: https://leetcode.com/problems/number-of-ways-to-form-a-target-string-given-a-dictionary/
bug:
  hints:
    - In the samples, no column has two letters of the name that follow each other.
    - Try the signs "a" and "b" with the name "ab". How many columns are needed, and how many are there?
  broken: 'for (let i = 1; i <= name.length; i++) {'
  fixed: 'for (let i = name.length; i > 0; i--) {'
  why: From short to long, an entry uses a value that was already changed in this column. Then one column gives two letters.
---
In a cellar, you find `n` old signs. All of them have the same number of letters, so the letters stand in columns. You want to cut out letters and put a name together.

You go from left to right. For each letter of the name, you cut the same letter out of one of the signs. It must be in a column to the right of the column that you used last, no matter on which sign. So each column is used at most once.

In how many ways can you do this? Two ways are different if at least one letter of the name comes from another sign or another column.

## Input

The first line has `n`. Each of the next `n` lines has one sign. The last line has the name.

## Output

Print the number of ways modulo `1,000,000,007`.

## Limits

- `1 ≤ n ≤ 1,000`
- all signs have the same length, from `1` to `1,000`
- the name has from `1` to `1,000` letters
- only the letters `a` to `z` are used
