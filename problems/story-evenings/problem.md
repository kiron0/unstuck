---
title: Story evenings
level: medium
topic: binary-search
added: 2026-12-29T12:17:00+06:00
summary: A long book is read aloud on a few evenings, chapter by chapter. How short can the longest evening be?
time: 2
memory: 256
samples: 2
notes:
  - The evenings have 7 + 2 + 5 = 14 and 10 + 8 = 18 pages. No other place for the break gives less than 18.
  - One evening for each two chapters gives 9, 9 and 9 pages.
hints:
  - Turn the question around. If no evening may have more than 20 pages, how many evenings do you need? How would you plan them?
  - Read each evening as long as the next chapter still fits. This gives the fewest evenings for a fixed limit. What happens to this number when the limit grows?
  - A larger limit never needs more evenings. So search for the smallest limit that works by cutting the range in half. Start the range at the longest chapter, because it must fit into one evening.
quiz:
  options: [union-find, geometry, tries]
  tell: >-
    The largest part should be as small as possible, and it is easy to check whether a given limit is enough.
thinking:
  limits: >-
    There are up to 200,000 chapters, and all pages together can be 200 trillion. So one pass over the chapters is cheap, but you cannot try each limit.
  slow: >-
    Store the best result for each beginning of the book and each number of evenings. With 200,000 chapters and as many evenings, this table is far too large.
  pattern: >-
    The answer itself is hard to find, but easy to test. And the test has a clear border. All limits below the answer fail, and all limits from the answer on work. A search with halves finds this border in about 48 tests.
  build: >-
    Write a function that counts the evenings for a limit. It adds chapters to the current evening, and begins a new one when the next chapter does not fit. Then keep a range from the longest chapter to all pages. Test the middle. If it needs at most k evenings, the answer is there or below. If not, it is above. At the end, count the evenings once more for the answer.
  corners: >-
    The limit cannot be smaller than the longest chapter, because a chapter is never split. With more evenings than chapters, the longest chapter is the answer. The new evening begins with the chapter that did not fit, and not with 0 pages. The middle must be computed without 32 bit steps such as a shift.
complexity:
  time: O(n log s)
  space: O(n)
  why: Here s is the number of all pages. Each test goes through the chapters once, and each test cuts the range in half.
method:
  name: Search for the answer
  spot:
    - The largest part should be small, or the smallest part should be large
    - A given limit is easy to test
    - If a limit works, every larger one works too
  steps:
    - Write a test for a fixed limit, usually with a greedy plan.
    - Choose a range that surely holds the answer.
    - Test the middle, and keep the half with the border.
    - Stop when the range has one number left.
  why: >-
    For a fixed limit, it is best to read as many chapters as possible each evening. Any other plan is never further in the book after the same number of evenings, so it cannot need fewer. A plan for some limit also works for each larger limit. So the tests give no, no, no and then yes, yes, yes, and the search always keeps the first yes inside its range.
ways:
  - name: Try all places for the breaks
    time: exponential
    note: Good for checking up to about 15 chapters.
  - name: A table for chapters and evenings
    time: O(k × n²)
    note: Works for a few hundred chapters. It also works when the cost of an evening is not a simple sum.
  - name: Search for the answer with a greedy test
    time: O(n log s)
    note: The usual way for large inputs.
tips:
  - Before you search, say aloud what a test means and which side of the border you keep. Most endless loops come from this step.
  - Use low + 1 only on the side that failed, and keep the middle on the side that worked.
  - Test one case with a single chapter, and one with more evenings than chapters.
twists:
  - change: The shortest evening should be as long as possible.
    then: Search again, but end each evening as soon as it has enough pages, and check if there are at least k evenings.
  - change: Between two chapters of the same evening, there is a break that is as long as five pages.
    then: Only the test changes. Add five pages for each chapter that is not the first one of its evening.
practice:
  name: Split Array Largest Sum
  url: https://leetcode.com/problems/split-array-largest-sum/
bug:
  hints:
    - In the samples, the answer is larger than the longest chapter.
    - There are more evenings than chapters. Which limits does the search try then?
  broken: 'let low = 0'
  fixed: 'let low = longest'
  why: The broken line lets the search try limits that are smaller than a chapter. The count then still gives this chapter an evening of its own, although it does not fit.
---
A storyteller wants to read a book aloud in a library. The book has `n` chapters, and each one has a number of pages. The chapters are read in their order, and a chapter is never split between two evenings.

The library is open for this on at most `k` evenings. Nobody likes a very long evening, so the longest one should have as few pages as possible.

How many pages does the longest evening have then? And how many evenings are needed at least, if no evening is longer than that?

## Input

The first line has `n` and `k`. The second line has the pages of the `n` chapters, in order.

## Output

Print the pages of the longest evening and the number of evenings, on one line.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ k ≤ 200,000`
- each chapter has from `1` to `1,000,000,000` pages
