---
title: Is this part a mirror?
level: hard
topic: strings
added: 2027-01-01T08:23:00+06:00
summary: Letters of a text change, and in between you must tell if a part reads the same from both sides.
time: 4
memory: 256
samples: 2
notes:
  - The part from 2 to 4 is "ada", which is a mirror. After the change, the text is "radur", and the part from 1 to 5 is not a mirror. The single letter at place 3 is one.
  - The text "noon" is the same from both sides, but "no" is not.
hints:
  - Without changes, you could compare a part with the same part of the backwards text by hash values. What do you need to keep these values up to date?
  - Give each letter a weight, its number times a power of a base. The value of a part is a sum of weights. Which tool gives sums of stretches while single values change?
  - Use two Fenwick trees. In the first one, the powers grow from left to right, and in the second one from right to left. A part is a mirror if both sums are the same after you have moved them to the same power.
quiz:
  options: [fenwick-trees, two-pointers, hashing]
  tell: >-
    Parts of a text must be compared with each other, again and again, and letters change. So turn each part into one number that is easy to update.
thinking:
  limits: >-
    There are up to 200,000 letters and 200,000 events. If you compared the letters of a part one by one, this could take 20,000,000,000 steps. Both kinds of events have to be fast.
  slow: >-
    For each question, walk from both ends of the part to its middle, and compare the letters.
  pattern: >-
    Two texts are almost surely equal if their hash values are equal. A hash value is a sum with one part for each letter. So a change of one letter changes one part of the sum. Sums with changes are what a Fenwick tree is made for.
  build: >-
    Choose a base and a remainder. In the first tree, letter i has the weight base^i, and in the second one base^(n - 1 - i). For a change, add the difference of the two letters times the weight to both trees. For a question from a to b, take both sums. The smallest power in the first one is a, and in the second one it is n - 1 - b. Multiply each sum by the power of the other one, and compare.
  corners: >-
    A single letter is always a mirror. A place can change several times, so remember the current letter and not the one from the beginning. Different parts can have the same hash value by chance. Two bases together make this extremely unlikely.
complexity:
  time: O((n + m) × log n)
  space: O(n)
  why: Each event works on two trees per base, with about 18 steps in each.
method:
  name: Hash values in a tree of sums
  spot:
    - Parts of a text are compared
    - Single letters change in between
    - Yes or no is enough as an answer
  steps:
    - Write the hash value as a sum over the letters.
    - Keep the sums in a tree that allows changes.
    - Do the same for the backwards text.
    - Move both values to the same power before you compare.
  why: >-
    Let the part go from a to b. Forwards, its value is the sum of letter i times base^(i - a). Backwards, it is the sum of letter i times base^(b - i). If the part is a mirror, letter i and letter a + b - i are equal, so both sums have the same terms in another order. If it is not a mirror, the two sums are different polynomials of the base. Two different ones agree only for a few bases, so an unlucky hit is very rare. The first tree gives the forwards value times base^a, and the second one gives the backwards value times base^(n - 1 - b). After you multiply the first one by base^(n - 1 - b) and the second one by base^a, both have the same extra factor. So you can compare them without any division.
ways:
  - name: Compare the letters
    time: O(n × m)
    note: Good for testing. It is even fast if most parts are not mirrors.
  - name: Segment tree
    time: O((n + m) × log n)
    note: Each part of the tree stores its forwards and its backwards value. To join two parts, multiply one of them by a power.
  - name: Two Fenwick trees
    time: O((n + m) × log n)
    note: Less code, and the values are plain sums.
tips:
  - Do not divide by a power. Multiply the other side by it.
  - In TypeScript, take a remainder below about 90,000,000. Then a product of two numbers is still exact. Two different bases make up for the smaller range.
  - For a change, add the difference between the new and the old letter. Then you do not need to remove anything.
twists:
  - change: The letters never change.
    then: Running totals are enough in place of trees. Or compute the longest mirror around each place in linear time.
  - change: The part may have one pair of letters that does not fit.
    then: Find the first wrong pair by halving with hash values. Then check the rest inside it.
  - change: A question asks if two different parts are equal.
    then: One tree is enough. Compare the two sums after moving them to the same power.
practice:
  name: Palindrome Queries
  url: https://cses.fi/problemset/task/2420
bug:
  hints:
    - In the samples, each place changes at most once.
    - Change the same place two times, and then ask about it. Which letter is taken out of the sum at the second change?
  broken: 'const difference = code - codes[place]'
  fixed: 'const difference = code - current[place]'
  why: The broken line always subtracts the letter from the beginning. At the second change of a place, another letter stands there, and it stays in the sum.
---
Above a shop, there is a long sign with `n` letters that can be exchanged one by one.

The owner likes parts of the text that are mirrors. A part is a mirror if it reads the same from left to right and from right to left, like `noon` or `level`.

Over time, `m` things happen. Either a letter is exchanged, or the owner asks if a certain part of the sign is a mirror right now. Answer all questions.

## Input

The first line has `n` and `m`. The second line has the `n` letters of the sign. Each of the next `m` lines is an event of one of two kinds:

- `1 k x`: the letter at place `k` is exchanged for the letter `x`
- `2 a b`: is the part from place `a` to place `b` a mirror?

There is at least one question.

## Output

Print `yes` or `no` for each question, one on each line.

## Limits

- `1 ≤ n, m ≤ 200,000`
- `1 ≤ a ≤ b ≤ n`
- all letters are from `a` to `z`
