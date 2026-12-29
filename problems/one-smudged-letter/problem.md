---
title: One smudged letter
level: hard
topic: strings
added: 2026-12-29T19:17:00+06:00
summary: Rain fell on an old diary. Where can a word stand in it, if at most one of its letters is wrong?
time: 2
memory: 256
samples: 2
notes:
  - The word tea stands at the beginning. The parts ten and sea have one wrong letter each.
  - The word appears nowhere as it is, but both parts ab and bb differ from bb in at most one letter. The part bb is right.
hints:
  - Compare the word with each place in the diary, letter by letter. When do you waste the most time?
  - Look at one place. Suppose you know how many letters fit from the left, and how many fit from the right. How do you see that there is only one wrong letter?
  - For the left side, put the word in front of the diary, with a sign between them that appears nowhere else. For each place, find how long the text from there equals the beginning. The z-function does this in one pass. For the right side, turn both texts around.
quiz:
  options: [heaps, union-find, geometry]
  tell: >-
    A word is compared with all places of a text, and a mistake is allowed. The letters before and after the mistake must fit exactly.
thinking:
  limits: >-
    The diary has up to 200,000 letters, and the word can be half as long. All comparisons together would take 10 billion steps.
  slow: >-
    For each place, compare letter by letter, and stop at the second mistake. This is fast for normal texts, but very slow for texts such as aaaa.
  pattern: >-
    One wrong letter cuts the word into two parts that both fit exactly. So two exact questions answer one question with a mistake. How long do the letters fit from the left, and how long from the right?
  build: >-
    Write a function that finds for each place of a text how long it equals the beginning of the text. Use it on the word, a separate sign and the diary. Use it again on both texts turned around. For each place, add the two numbers. If the first one is the whole word, the place is right. If the sum is one less than the length of the word, there is exactly one wrong letter.
  corners: >-
    A word with one letter fits everywhere with at most one mistake. The place in the turned text is easy to get wrong by one, so test it with a small example. The sign in the middle must not be a letter. If the word fits completely, both numbers are the whole length, so check this case first.
complexity:
  time: O(n + m)
  space: O(n + m)
  why: The right end of the known stretch only moves forward, so each letter is compared successfully only once.
method:
  name: Fit from both sides with the z-function
  spot:
    - A word is searched in a text, and one mistake is allowed
    - You need the length of the common beginning at each place
    - The same question can be asked from the right side
  steps:
    - Join the word, a separate sign and the text.
    - For each place, copy what you know from the last long match, and compare on from there.
    - Do the same with both texts turned around.
    - Join both numbers at each place.
  why: >-
    The z-function remembers the stretch that equals the beginning and reaches the farthest to the right. A place inside this stretch looks like an earlier place near the beginning, so its number is known already. But this is only true up to the end of the stretch, because nothing is known about the letters after it. From there on, the letters are compared, and each success moves the end forward. So all comparisons together take linear time.
ways:
  - name: Letter by letter, stop at the second mistake
    time: O(n × m)
    note: Very fast for normal texts, but not for texts with few different letters.
  - name: Rolling hash with binary search
    time: O(n log m)
    note: Finds the first mistake at each place, and then compares the rest. Easy to extend to more mistakes.
  - name: The z-function from both sides
    time: O(n + m)
    note: Exact, and with very little code.
  - name: Bits for each letter
    time: O(n × m / 32)
    note: Good for short words. More mistakes only need more lines.
tips:
  - Test the function alone with aaaabaa. The numbers after the first letter are 3, 2, 1, 0, 2 and 1.
  - The prefix function of KMP answers another question. It gives the longest match that ends at a place, and the z-function gives the one that begins there.
  - A place i of the text is the place n - m - i of the turned text, if you count from 0 and mean a part with m letters.
twists:
  - change: Up to three letters can be wrong.
    then: Jump from mistake to mistake with a hash and a binary search, at most four times for each place.
  - change: One letter of the word can be missing in the diary.
    then: Look at parts with m - 1 letters. The numbers from the left and from the right must add up to at least m - 1.
  - change: Two letters next to each other can be swapped.
    then: The sum must be two less than the length, and the two letters in between must be the same in the other order.
practice:
  name: Find the Occurrence of First Almost Equal Substring
  url: https://leetcode.com/problems/find-the-occurrence-of-first-almost-equal-substring/
bug:
  hints:
    - The samples have few repeated letters. Test a word with many equal letters.
    - You copy a number from an earlier place. How far to the right is it really known?
  broken: 'let length = i < end ? fit[i - start] : 0'
  fixed: 'let length = i < end ? Math.min(fit[i - start], end - i) : 0'
  why: The earlier number can reach beyond the end of the known stretch. Nothing is known about the letters there, so the number must be cut at this end.
---
Rain fell on an old diary, and some letters are no longer the ones that were written. You look for a word in it.

The word can stand at a place if at most one of its letters is different there. No letters were lost, and none were added.

At how many places does the word stand without a mistake, and at how many with exactly one wrong letter? The places can overlap.

## Input

The first line has the word. The second line has the text of the diary, without spaces.

## Output

Print the number of places without a mistake, and the number of places with exactly one wrong letter.

## Limits

- the diary has from `1` to `200,000` letters from `a` to `z`
- the word has at least one letter from `a` to `z`, and it is not longer than the diary
