---
title: One long word from many slips
level: medium
topic: strings
added: 2027-01-02T08:16:00+06:00
summary: Glue slips of paper together and lay equal letters on top of each other. Which long word do you get?
time: 1
memory: 256
samples: 2
notes:
  - The end "ne" of "stone" is also the beginning of "nest", so both parts lie on top of each other. This gives "stonest". After that, "st" is the end and also the beginning of "star".
  - The words share nothing, so they are just put one after the other.
hints:
  - Only the end of the long word and the beginning of the new slip matter. How many letters of the long word do you have to look at, at most?
  - You need the longest beginning of the slip that is also the end of the long word. Do you know a tool that finds beginnings of a word again inside of a text?
  - Write the slip, then a sign that is no letter, and then the last letters of the long word. For the last place of this text, which value of the prefix function do you get?
quiz:
  options: [hashing, two-pointers, tries]
  tell: >-
    The beginning of one text is compared with the end of another one, for all lengths at once. This is what the prefix function does.
thinking:
  limits: >-
    All slips together have up to 300,000 letters. The long word can get just as long. So the work for a slip must depend on its own length, and not on the length of the long word.
  slow: >-
    For each slip, try all lengths from long to short, and compare the end of the long word with the beginning of the slip.
  pattern: >-
    The longest beginning of one word that is the end of another one is a value of the prefix function, if both are written one after the other.
  build: >-
    Keep the long word as a list of letters. For each slip, take as many letters from its end as the slip has, or all of them if there are fewer. Write the slip, a separator and this end into one text, and compute the prefix function. The value at the last place is the number of shared letters. Add the rest of the slip to the long word.
  corners: >-
    The separator is important, because without it, the shared part could become longer than the end itself. A slip can be hidden completely under the long word, and then nothing is added. Do not copy the long word for each slip, because this takes too much time.
complexity:
  time: O(s)
  space: O(s)
  why: For each slip, the work is about three times its length, and s is the number of letters on all slips.
method:
  name: Slip, separator, end
  spot:
    - Texts are joined with a shared part
    - The longest shared part is wanted
    - The left text gets longer and longer
  steps:
    - Cut the left text to the length of the right one.
    - Write right, separator and left together.
    - Compute the prefix function.
    - Read the value at the end.
  why: >-
    The prefix function tells for each place how long the longest beginning of the text is that ends at this place, without being the whole text up to there. At the last place of our text, this beginning is a beginning of the slip, because it cannot go over the separator. The separator comes only once. And since it ends at the last place, it is also an end of the long word. So the value is exactly the longest shared part. It cannot be longer than the slip, so the letters that were cut off at the left are never needed. All computing for a slip depends only on its own length, so the sum over all slips stays small.
ways:
  - name: Compare each length
    time: O(s × length)
    note: Fine for short slips. A long slip with many equal letters makes it slow.
  - name: Hash values
    time: O(s)
    note: Keep hash values for the end of the long word and the beginning of the slip, and compare them for each length. Equal values can be a coincidence.
  - name: Prefix function
    time: O(s)
    note: Always right, and only one short loop.
tips:
  - For the longest beginning of A that is an end of B, write A, a separator and B together, and take the last value of the prefix function.
  - Only as many letters as the shorter text has can be shared.
  - Build a long text as a list, and join it once at the end.
twists:
  - change: You may choose the order of the slips, and the word should be as short as possible.
    then: This is much harder. With few slips, use a table over sets and the last slip.
  - change: The shared part does not have to be as long as possible.
    then: Then there are many results. Each border of the last value is one more possible overlap.
  - change: The new slip can also be put at the front.
    then: Do the same with both words the other way round, and keep a list that grows at both ends.
practice:
  name: Compress Words
  url: https://codeforces.com/problemset/problem/1200/E
bug:
  hints:
    - In the samples, the shared part is never longer than the word so far.
    - Try the slips "a" and "aa". How many letters can they share at most? What does the broken code find?
  broken: 'const text = slip + end'
  fixed: 'const text = `${slip}#${end}`'
  why: Without the separator, a beginning can go over the border between both words. Then the code finds more shared letters than there are.
---
You have `n` slips of paper, and there is a word on each of them. You glue them together from left to right into one long word.

You always do it in the same way. Look at the end of the long word and at the beginning of the next slip. If some letters are equal there, put the slip on top, so that these letters lie exactly on each other. The shared part should be as long as possible. If nothing is equal, just put the slip directly behind the long word.

For example, "lemon" and "money" share "mon", and this gives "lemoney".

Which word do you get in the end?

## Input

The first line has `n`. Then `n` lines follow with one word each.

## Output

Print the long word.

## Limits

- `1 ≤ n ≤ 100,000`
- only the letters `a` to `z` are used, and each word has at least one letter
- all words together have at most `300,000` letters
