---
title: Page numbers without spaces
level: medium
topic: dynamic-programming
added: 2026-12-30T19:30:00+06:00
summary: Somebody wrote a list of page numbers without any spaces. In how many ways can the digits be read as such a list?
time: 1
memory: 256
samples: 2
notes:
  - The book has 25 pages. The list can be 1 2 3, or 12 3, or 1 23. The number 123 is larger than 25.
  - The number 99 is too large, so each 9 must stand alone.
hints:
  - Look at the first number of the list. How many digits can it have? What is left after you take it away?
  - The rest of the digits is the same task again, only shorter. Many different beginnings leave the same rest, so do not count it again and again.
  - Let ways of i be the number of ways to read the first i digits. From each place, go on by 1, 2, 3 and more digits as long as the number is allowed, and add the ways to the new place.
quiz:
  options: [greedy, tries, number-theory]
  tell: >-
    You count the ways to cut a row into allowed pieces. What comes after a cut does not depend on the cuts before it, so counts can be reused.
thinking:
  limits: >-
    There can be 200,000 digits, so the number of ways has thousands of digits, and you can never list them. But a page number has at most 7 digits. So there are only a few choices at each place.
  slow: >-
    Try every length for the first number and call the same function for the rest. Each place branches again, so the time doubles with every digit or two.
  pattern: >-
    All lists that use up the same first i digits continue in the same way. So only their number matters, not how they look.
  build: >-
    Start with one way for zero digits. Go through the places from left to right. From place i, build the number that starts here digit by digit. As long as it is at least 1 and at most k, add the ways of i to the place after the last digit. Stop when the number is 0 or too large. The answer is the value at the end, always with the remainder for 1,000,000,007.
  corners: >-
    No page has the number 0, and no number starts with 0. So a 0 can only be inside or at the end of a number. Two zeros can make every reading impossible, and then the answer is 0.
complexity:
  time: O(n × d)
  space: O(n)
  why: From each of the n places, at most d digits are read, where d is the number of digits of k. This is at most 7.
method:
  name: Count the ways up to each place
  spot:
    - A row is cut into allowed pieces
    - Only the number of ways is wanted
    - What follows does not depend on what came before
  steps:
    - Give the empty beginning one way.
    - From each place, try all allowed pieces.
    - Add the ways of this place to the place after the piece.
    - Read the result at the end.
  why: >-
    Each list for the first j digits has a last number. If it starts after i digits, the numbers before it are a list for exactly the first i digits. Different last numbers give different lists, so nothing is counted twice. When the walk reaches place i, all pieces that end there have been added, because they start further left. So the value of i is complete before it is used.
ways:
  - name: Try all cuts
    time: exponential
    note: Good for testing with up to 15 digits.
  - name: Remember results for each rest
    time: O(n × d)
    note: The function that calls itself with a store. For long rows, the calls go too deep.
  - name: Fill a list from the left
    time: O(n × d)
    note: The same work without deep calls. Only the last 7 values are really needed.
tips:
  - Build the number digit by digit instead of cutting out a text and converting it. It is faster, and you can stop early.
  - Begin with 1 for the empty row. If you begin with 0, everything stays 0.
  - Take the remainder after each addition. In JavaScript, the sums then stay far below the exact limit of numbers.
twists:
  - change: Print one possible list.
    then: Store for each place where a way came from, and go back from the end.
  - change: The list must have exactly m numbers.
    then: Add the count of numbers as a second part of the state.
  - change: The page numbers in the list must grow.
    then: The last number matters now. For each place, store the ways by the length of the last number, and compare numbers of equal length.
practice:
  name: Decode Ways
  url: https://leetcode.com/problems/decode-ways/
bug:
  hints:
    - There is no 0 in the samples.
    - The book has 20 pages, and the digits are 105. Is 1 05 a list of page numbers?
  broken: 'if (page > k) break'
  fixed: 'if (page < 1 || page > k) break'
  why: The broken line lets a number begin with 0, so it also counts lists like 1 05 or 1 0 5. When the first digit is 0, the number is 0 at that moment, and the reading from this place must stop.
---
A friend wrote down some page numbers of a book for you. But the friend forgot the spaces, so now there is only one long row of digits.

The book has the pages 1 to `k`. In the list, there can be any page numbers in any order, and the same page can appear more than once. No number was written with a `0` in front.

How many different lists could your friend have meant?

## Input

The first line has `k`, the number of pages. The second line has the row of digits.

## Output

Print the number of possible lists. It can be very large, so print its remainder after dividing by `1,000,000,007`. If there is no possible list, print `0`.

## Limits

- `1 ≤ k ≤ 1,000,000`
- the row has from `1` to `200,000` digits
