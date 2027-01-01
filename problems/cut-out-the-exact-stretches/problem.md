---
title: Cut out the exact stretches
level: medium
topic: hashing
added: 2027-01-02T00:10:00+06:00
summary: Put days of a hiking diary on pages, so that each page has exactly the sum s. How many pages are possible?
time: 1
memory: 256
samples: 2
notes:
  - The pages can hold the days 1 and 2, the days 3 to 5, and the days 6 and 7. Each of them has the sum 4.
  - Each of the two days with the number 0 can have a page of its own.
hints:
  - Suppose you know all stretches with the sum s. Many of them overlap. Which one would you take first?
  - The stretch that ends first leaves the most days for the others. So go from left to right, and take a stretch as soon as one ends. How do you notice this?
  - Keep the total from the beginning. A stretch with the sum s ends today if the total minus s was a total before. What must you forget after taking a stretch?
quiz:
  options: [two-pointers, dynamic-programming, binary-search]
  tell: >-
    The sum of a stretch is the difference of two totals. With negative numbers, a moving window does not work, but a memory of earlier totals does.
thinking:
  limits: >-
    There are up to 200,000 days, so looking at all stretches takes far too long. One pass with a fast lookup for each day is enough.
  slow: >-
    For each day, look at all stretches that end there. Keep the best number of pages for each beginning of the diary.
  pattern: >-
    Choosing the most stretches without overlap is done by the earliest end. And the totals tell when a stretch with the right sum ends.
  build: >-
    Keep the total of all numbers so far and a set of earlier totals, with 0 at the start. For each day, add the number to the total. If the set holds the total minus s, a stretch ends here. Count it and empty the set. In both cases, put the total of today into the set.
  corners: >-
    The numbers can be negative, so the totals go up and down. The sum s can be 0, and then a page still needs at least one day. Look into the set before you add the total of today. Maybe no page is possible.
complexity:
  time: O(n)
  space: O(n)
  why: Each total goes into the set once and is removed at most once.
method:
  name: Take the first stretch that ends
  spot:
    - As many stretches as possible, without overlap
    - Each stretch has an exact sum
    - Numbers can be negative
  steps:
    - Keep the total from the beginning.
    - Look for the matching earlier total.
    - If it is there, count and forget everything before.
    - Remember the total of today.
  why: >-
    Look at the stretch that ends first among all stretches with the sum s. In each solution, the first page ends on the same day or later. So you can replace this page by the stretch that ends first, and nothing overlaps, because all other pages come later. So some best solution begins with this stretch. After that, only the days behind it are left, and the same argument works again. Emptying the set does exactly this. All totals that stay in the set belong to stretches that begin after the last page.
ways:
  - name: Best number for each beginning
    time: O(n²)
    note: For each day, try all stretches that end there. Good for testing.
  - name: Best number with the last place of each total
    time: O(n)
    note: Store for each total the last day with it. This also works, but it needs two tables.
  - name: First end with a set of totals
    time: O(n)
    note: One set, which is emptied after each page.
tips:
  - For the most things without overlap, take the one that ends first.
  - For an exact sum with negative numbers, think of totals from the beginning and not of a moving window.
  - Decide what is looked up before you store something new. This avoids stretches without any day.
twists:
  - change: The sum of each page must be at least s, and no number is negative.
    then: No set is needed. Add up days until the sum is large enough, then begin again with 0.
  - change: Each page brings as many points as it has days.
    then: The earliest end is not always the best any more. Use a table with the best points for each day.
  - change: You want the number of all stretches with the sum s, and they may overlap.
    then: Never empty the memory, and store how often each total was there.
practice:
  name: Maximum Number of Non-Overlapping Subarrays With Sum Equals Target
  url: https://leetcode.com/problems/maximum-number-of-non-overlapping-subarrays-with-sum-equals-target/
bug:
  hints:
    - In the samples, no two stretches with the right sum overlap.
    - Try s = 3 with the days 1, 2 and 1. Which two stretches have the sum 3, and can both of them have a page?
  broken: 'seen.delete(total - wanted)'
  fixed: 'seen.clear()'
  why: After a page, no stretch may begin before its end. The broken line forgets only one of the earlier totals.
---
A hiking diary has one number for each of `n` days. It says how many metres you went up on this day. If you went down, the number is negative.

You want to make an album. Each page shows one or more days in a row, and the sum of their numbers must be exactly `s`. No day may be on two pages, and days can be left out.

What is the largest possible number of pages?

## Input

The first line has `n` and `s`. The second line has the `n` numbers.

## Output

Print the largest number of pages.

## Limits

- `1 ≤ n ≤ 200,000`
- each number is from `-1,000,000` to `1,000,000`
- `s` is from `-1,000,000,000` to `1,000,000,000`
