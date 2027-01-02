---
title: Words at both ends
level: hard
topic: tries
added: 2027-01-02T10:14:00+06:00
summary: Count the pairs where an earlier word is at the beginning and also at the end of a later one.
time: 2
memory: 256
samples: 2
notes:
  - The word "la" is at both ends of "lala" and of "lalala". The word "lala" is at both ends of "lalala" too, where the two copies share two letters. The last word comes after all others, but no other word is at its ends.
  - The same word three times gives 3 pairs.
hints:
  - For one new word, which earlier words are at its beginning? A tree of letters finds all of them in one walk. But how can you check the end at the same time?
  - If a word with k letters is at the end of a longer word, compare it from the back. What must be true for its last letter, its second to last letter and so on?
  - Walk from both ends at once. In step i, look at letter i from the front and at letter i from the back as one pair. Build the tree from such pairs and not from single letters.
quiz:
  options: [hashing, strings, two-pointers]
  tell: >-
    All words that are beginnings of a new word should be found in one walk. This is what a tree of letters does, and here each step holds two letters.
thinking:
  limits: >-
    All words together have up to 300,000 letters, but there can be a lot of words. So comparing each word with all earlier ones is too slow. Each letter should be looked at only a few times.
  slow: >-
    Compare each pair of words, once at the beginning and once at the end.
  pattern: >-
    Two checks with the same length can be joined into one check, if each step tests both of them.
  build: >-
    Change each word into a list of pairs. Pair i has letter i from the front and letter i from the back. Now a word is at both ends of another word exactly if its list is the beginning of the other list. So keep a tree of pairs, with a count at each point for the words that end there. For each new word, walk along its pairs, make missing points, and add up the counts on the way. At the last point, raise the count by 1.
  corners: >-
    Equal words count, because a word is at both ends of itself. Add the count of the last point before you raise it, so that a word is not paired with itself. The two copies may share letters. Only earlier words count, so the order is important. A longer word can never be at the ends of a shorter one.
complexity:
  time: O(L)
  space: O(L)
  why: L is the number of letters in all words, and each letter means one step in the tree.
method:
  name: A tree of letter pairs
  spot:
    - A word must be a beginning and an end
    - Many words are compared with many others
    - Two checks run over the same length
  steps:
    - Pair the letters from both ends.
    - Walk down the tree of pairs.
    - Add up the counts on the way.
    - Raise the count at the last point.
  why: >-
    Let the short word have k letters. It is at the beginning of the long word if the first k letters are the same. It is at the end if the last k letters are the same, and this can be tested from the back, letter by letter. Both tests have k steps. So step i of both tests asks for the same letter i from the front and the same letter i from the back. This is exactly one pair in both lists. So the two tests together say that the first k pairs are the same. The list of the short word has k pairs, so it is a beginning of the long list. In the tree, all such words end at points on the walk of the long word, and no other words do.
ways:
  - name: Compare all pairs
    time: O(n × L)
    note: Simple and good for testing.
  - name: Lengths where beginning and end are the same
    time: O(L)
    note: Use a tree of single letters for the beginnings. For each new word, compute with the Z method which lengths are also an end, and count only those.
  - name: Sums of letters
    time: O(L)
    note: Use one running number for the beginning and one for the end. If both are equal, look up the earlier words in a map. Very rarely, two different words can have the same number.
  - name: A tree of pairs
    time: O(L)
    note: Exact and short. One map for all steps is enough.
tips:
  - If two conditions have the same length, try to check them in the same step.
  - The end of a word is the beginning of the word when you read it from the back.
  - To count each pair once, first ask for the earlier items, and then add the new one.
twists:
  - change: The short word has to be at the beginning or at the end.
    then: Count beginnings with one tree and ends with a second one. Then subtract the pairs where both are true.
  - change: The two copies may not share letters.
    then: Stop the walk in the middle of the word, so that only words with at most half of its length count.
  - change: The order of the words does not matter.
    then: Sort the words by length first. Equal words still count once for each pair.
practice:
  name: Count Prefix and Suffix Pairs II
  url: https://leetcode.com/problems/count-prefix-and-suffix-pairs-ii/
bug:
  hints:
    - In the samples, each word that is at the beginning is also at the end.
    - Try the words "a" and "ab". Is "a" at both ends of "ab"?
  broken: 'const step = `${point} ${word[i]}`'
  fixed: 'const step = `${point} ${word[i]}${word[word.length - 1 - i]}`'
  why: The broken line only looks at the beginning. So it also counts words that are not at the end.
---
You collect words and write them down in a list, one after the other.

Sometimes, a new word has an older word at both ends. This means that the older word is at the beginning of the new word and also at its end. The two copies can share some letters. For example, `aba` is at both ends of `ababa`. A word is also at both ends of itself.

Count all pairs of places in the list where this is true. In each pair, the word at the earlier place must be at both ends of the word at the later place.

## Input

The first line has `n`. Then `n` lines follow with one word each.

## Output

Print the number of pairs.

## Limits

- `1 ≤ n ≤ 100,000`
- the words have small letters from `a` to `z`
- all words together have at most `300,000` letters
