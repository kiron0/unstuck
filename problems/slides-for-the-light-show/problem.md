---
title: Slides for the light show
level: hard
topic: tries
added: 2026-12-31T02:30:00+06:00
summary: Two slides together light a lamp where exactly one of them is open. Which allowed slide gives the brightest light?
time: 2
memory: 512
samples: 2
notes:
  - For the first question, the slides 1, 4 and 6 are allowed. With 5, they give 4, 1 and 3. For the second one, all slides are allowed, and 9 with 5 gives 12. For the third one, no slide is allowed.
  - The only slide gives 7 with 0, and 0 with itself.
hints:
  - Forget the limit for a moment. Which binary digit of the result matters most? What should the slide look like at this digit?
  - Store all slides in a tree, digit by digit from the highest one. Then you can walk down and always try to go to the opposite digit. How does the limit change this?
  - You know all questions before you answer them. So sort them by their limit. Then put slides into the tree only when they are allowed, and the tree always holds exactly the right ones.
quiz:
  options: [bits, two-pointers, segment-trees]
  tell: >-
    The best partner is found digit by digit, and the numbers share their first digits. A tree of digits holds all of them.
thinking:
  limits: >-
    There are up to 100,000 slides and 100,000 questions. All pairs together are 10,000,000,000. With 30 digits for each number, a tree needs about 6,000,000 steps in total.
  slow: >-
    For each question, try all slides that are not above the limit. This is fine for a few thousand slides and questions.
  pattern: >-
    One high digit is worth more than all lower digits together. So the best result is built from the highest digit down, and each choice is final.
  build: >-
    Sort the slides, and sort the questions by their limit. For each question, first add all slides up to its limit to the tree. If the tree is empty, the answer is -1. Otherwise, walk from the top. At each digit, go to the opposite digit of your slide if there is a way, and add its value to the result. If not, take the equal digit. Store the answer at the place of the question in the input.
  corners: >-
    A slide that is equal to the limit is allowed. If all slides are above the limit, the answer is -1. The result can be 0, when the only allowed slide is the same as yours. The answers must be printed in the order of the input, not in the sorted order.
complexity:
  time: O((n + q) × 30 + sorting)
  space: O(n × 30)
  why: Each slide and each question walks down one way with 30 digits.
method:
  name: Sorted questions and a tree of digits
  spot:
    - The best XOR partner is wanted
    - Only items up to a limit are allowed
    - All questions are known before
  steps:
    - Sort items and questions by size and limit.
    - Add items as soon as they are allowed.
    - Walk to the opposite digit whenever you can.
    - Put the answers back into the old order.
  why: >-
    Because questions come with growing limits, items never have to be removed. When a question is answered, the tree holds exactly the slides up to its limit. In the walk, suppose that some slide fits all digits so far and has the opposite digit next. Then this digit of the result is 1. Any slide with the equal digit gives 0 there, and even if all of its lower digits gave 1, the result would be smaller. So going to the opposite digit is always right. If there is no such slide, only one way is left. At the end, the walk has built the best result.
ways:
  - name: Try all slides for each question
    time: O(n × q)
    note: Good for testing.
  - name: Tree with the smallest slide at each place
    time: O((n + q) × 30)
    note: No sorting of questions. Go to the opposite digit only if its smallest slide is within the limit.
  - name: Sorted list and halving
    time: O(q × 30 × log n)
    note: In a sorted list, each beginning of digits is a stretch. Halve it at each digit. No tree is needed.
tips:
  - If all questions are known, you may answer them in any order. Sorting them often makes a hard condition disappear.
  - Store the place of each question before you sort. Many wrong answers are only right answers in the wrong order.
  - Use two long arrays for the tree and not one object for each place. With 3,000,000 places, this makes a big difference.
twists:
  - change: You must answer each question before you see the next one.
    then: Store the smallest slide in each place of the tree, and walk only to places where it is within the limit.
  - change: A question asks for slides from place l to place r in the input.
    then: Keep one version of the tree for each beginning, and count slides as the difference of two versions.
  - change: You want the smallest result and not the largest one.
    then: Walk to the equal digit whenever this is possible.
practice:
  name: Maximum XOR With an Element From Array
  url: https://leetcode.com/problems/maximum-xor-with-an-element-from-array/
bug:
  hints:
    - In the samples, no slide is exactly as large as a limit.
    - The only slide is 3, and the limit is 3. Is it allowed?
  broken: 'while (added < slides.length && slides[added] < limit) add(slides[added++])'
  fixed: 'while (added < slides.length && slides[added] <= limit) add(slides[added++])'
  why: A slide with exactly the number of the limit is allowed. The broken line stops before it. So the best partner can be missing, or the answer is -1 although there is a slide.
---
For a light show, there are `n` slides. Each slide has 30 small windows in a row, and each window is open or closed. A slide is written as a number. In the binary system, the digit 1 means open and 0 means closed.

If you put two slides into the projector, a lamp shines where exactly one of the two windows is open. The lamps show a new number in the binary system, and this number is the brightness.

Some slides are not unpacked yet. The box has been unpacked only up to a certain number, so only slides with a number up to this limit can be used.

Answer `q` questions. For each one, you hold your own slide `x`, and the limit is `m`. What is the largest brightness that you can get with one slide from the box?

## Input

The first line has `n` and `q`. The second line has the numbers of the slides in the box. Each of the next `q` lines has the numbers `x` and `m` of a question.

## Output

For each question, print the largest brightness on its own line. If no slide can be used, print `-1`.

## Limits

- `1 ≤ n, q ≤ 100,000`
- all numbers of slides, `x` and `m` are from `0` to `1,000,000,000`
