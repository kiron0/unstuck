---
title: All signs in any order
level: hard
topic: hashing
added: 2027-01-02T20:16:00+06:00
summary: Put all your word signs side by side, in any order. At how many places of a long text does this fit?
time: 1
memory: 256
samples: 2
notes:
  - The text "sunseasea" matches "sunsea" at place 1 and "seasun" nowhere. At place 4, there is "seasea", but you have only one sign with "sea".
  - Both orders appear. At place 1 there is "redtea", and at place 4 there is "teared".
hints:
  - There are far too many orders of the signs. What do all these orders have in common?
  - All signs are equally long. If you know where the first sign begins, where do the others begin? So cut the text into pieces of this length.
  - Move a window over the pieces, one piece at a time. What changes in the counts? And how many different ways to cut the text do you have to look at?
quiz:
  options: [two-pointers, strings, tries]
  tell: >-
    The order does not matter, only how often each word appears. So words are counted in a map and compared.
thinking:
  limits: >-
    The text has up to 200,000 letters, and there can be many signs. Testing each place from the beginning would cut out all words again and again.
  slow: >-
    At each place, cut out as many words as there are signs, and compare them with the signs.
  pattern: >-
    The window for a place and the window one sign later share almost all of their words. So only one word comes in and one goes out.
  build: >-
    Let w be the length of a sign. Count in a map how often you have each word. Now look at the w different beginnings 0 to w - 1, and cut the text from there into words of length w. Move through these words with a window. When a new word comes in, count it. If the window now has more copies of this word than you have signs, throw out words from the left until this is no longer true. A word that is on no sign empties the window in the same way. If the window has as many words as there are signs, you have found a place.
  corners: >-
    The same word can be on several signs, and then you need all of them. The places that you find can overlap. The signs together may be longer than the text, and then the answer is 0.
complexity:
  time: O(n × w)
  space: O(n)
  why: Each place of the text begins exactly one word, which is cut out once, comes into a window once and leaves it at most once.
method:
  name: A window of words for each beginning
  spot:
    - Several pieces of equal length in any order
    - All places in a long text are asked
    - Pieces can appear more than once
  steps:
    - Count the pieces that you have.
    - Cut the text from each possible beginning.
    - Let words in on the right.
    - Throw words out on the left if there are too many.
  why: >-
    Every place of the text belongs to exactly one of the w ways to cut, because its remainder after dividing by w decides this. So no place is missed or counted twice. Now look at one way to cut. The window never holds more copies of a word than you have signs. After each step, it is the longest such window that ends at the newest word. This is because a longer window would have too many copies of some word, and moving on never repairs this. If the window has as many words as there are signs, and no word appears too often, then each word must appear exactly as often as on the signs. So the window is one of the orders. The other way round, if some order of the signs ends at the newest word, it has no word too often, so the longest window is at least as long, and it cannot be longer than the number of signs.
ways:
  - name: Test each place
    time: O(n × total length of the signs)
    note: Good for testing.
  - name: Windows of words
    time: O(n × w)
    note: Each word is cut out and looked up once.
  - name: Numbers for words
    time: O(n)
    note: Compute a rolling hash for each place. Then a word costs the same for any length.
tips:
  - If the order does not matter, compare counts.
  - Pieces of equal length split all places into a few rows that never mix.
  - Keep a window that is always allowed. Then you only have to look at its size.
twists:
  - change: The signs can have different lengths.
    then: The cutting trick is gone, and the question becomes much harder. For a few signs, use sets of signs that are already placed.
  - change: You have only one letter on each sign.
    then: This is the search for all mixed versions of one word in a text, with one single way to cut.
  - change: You may leave out one of the signs.
    then: Keep the same window, and also count the places where it has one word less than there are signs.
practice:
  name: Substring with Concatenation of All Words
  url: https://leetcode.com/problems/substring-with-concatenation-of-all-words/
bug:
  hints:
    - In the samples, each word is on only one sign.
    - Take two signs that both say "ab", and the text "abab". How many copies of the word do you need?
  broken: 'for (const sign of signs) needed.set(sign, 1)'
  fixed: 'for (const sign of signs) needed.set(sign, (needed.get(sign) ?? 0) + 1)'
  why: If a word is on two signs, it must appear twice. The broken line allows it only once, so the window never gets long enough.
---
You have `k` wooden signs, and on each one is a word. All words have the same number of letters. The same word can be on more than one sign.

If you put all signs side by side in some order, they form one long word. You can choose any order.

In a long text, find all places where one of these long words begins. How many places are there?

## Input

The first line has `k`. Then `k` lines follow with one word each. The last line has the text.

All letters are small letters from `a` to `z`.

## Output

Print the number of places.

## Limits

- `1 ≤ k ≤ 20,000`
- the words have from `1` to `50` letters, and all are equally long
- the text has from `1` to `200,000` letters
- all signs together have at most `200,000` letters
