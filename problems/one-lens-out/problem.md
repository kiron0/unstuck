---
title: One lens out
level: easy
topic: prefix-sums
added: 2026-12-30T00:20:00+06:00
summary: A row of lenses makes things larger. How strong is it without the first lens, without the second one, and so on?
time: 2
memory: 256
samples: 2
notes:
  - Without the first lens, you get 3 × 4 × 5 = 60. Without the last one, you get 2 × 3 × 4 = 24.
  - Without the last lens, you get 1000 × 2000 = 2000000. The last six digits are all 0, so the answer is 0.
hints:
  - The first idea is to multiply all lenses once, and then to divide by the one that is missing. Why does this fail if you only know the last six digits?
  - Think about the missing lens. All others are either on its left side or on its right side. Can you know the product of each side in advance?
  - Go from left to right and save the product of everything before each lens. Then go back from right to left, and carry the product of everything behind it.
quiz:
  options: [graphs, backtracking, heaps]
  tell: >-
    Each answer is about everything except one place in a row. So it is made of a beginning and an end of this row.
thinking:
  limits: >-
    There are up to 200,000 lenses. To multiply all the others for each one takes 40 billion steps.
  slow: >-
    For each lens, go through all the others and multiply them.
  pattern: >-
    The products of neighbouring questions have almost everything in common. All beginnings of the row can be computed in one pass, and all ends as well.
  build: >-
    Let the product before the first lens be 1. Go to the right, and save for each lens the product of all lenses before it. Then start again with 1 on the right side and go to the left. For each lens, multiply the saved product by the one that you carry, and only then include the lens itself.
  corners: >-
    With a single lens, nothing is left, and the product of nothing is 1. Take the remainder after each multiplication, or the numbers get too large to be exact. Do not print zeros in front.
complexity:
  time: O(n)
  space: O(n)
  why: You go through the row twice, with one or two multiplications for each lens.
method:
  name: Everything before, everything behind
  spot:
    - An answer is needed for each place, without the place itself
    - What you combine can only be put together, not taken apart
    - The order of the parts does not change
  steps:
    - Save the result of all items before each place.
    - Carry the result of all items behind it on the way back.
    - Combine both for each place.
    - Add the item itself only after that.
  why: >-
    All lenses except lens i are the ones before it and the ones behind it, and no lens is in both groups. So the product of the two groups is the answer. The remainder does not change this. The last digits of a product depend only on the last digits of its factors. But they do not depend on division in the same way, and so the total cannot simply be divided. For example, if the total ends with six zeros, you cannot see any more what it would be without one lens.
ways:
  - name: Multiply all others
    time: O(n²)
    note: Good for checking.
  - name: Divide the total product
    time: O(n)
    note: Works for exact numbers without zeros, but not with remainders by 1,000,000.
  - name: From both sides
    time: O(n)
    note: Only multiplies. It also works for the largest value, the greatest common divisor and many other things.
tips:
  - Use the same idea for "the largest of all others" or "the greatest common divisor of all others". These cannot be taken apart either.
  - Write down what the product of nothing is before you start. For sums it is 0, for products it is 1.
  - Both factors are smaller than a million or a billion here. Check that their product is still exact in your language.
twists:
  - change: Two neighbouring lenses are taken out together.
    then: Combine everything before the first of them with everything behind the second one.
  - change: Any two lenses are taken out, and there are many such questions.
    then: Now a part in the middle is needed, too. A segment tree gives you the product of any stretch.
  - change: The remainder is by a prime number.
    then: Then you can divide by using an inverse. But you still have to handle lenses that are multiples of the prime.
practice:
  name: Product of Array Except Self
  url: https://leetcode.com/problems/product-of-array-except-self/
bug:
  hints:
    - In the samples, there are only a few small lenses.
    - How large does the product on the right side get with 20 strong lenses?
  broken: 'right = right * lenses[i]'
  fixed: 'right = (right * lenses[i]) % MOD'
  why: The broken line keeps the full product of the right side. After a few lenses, it is too large to be stored exactly, and the last digits are wrong.
---
A telescope has `n` lenses in one long tube. Lens `i` makes everything `a[i]` times as large. All lenses together multiply their strengths. With lenses of the strengths 2, 3 and 5, you see everything 30 times as large.

Today, the lenses are cleaned. One after another, each lens is taken out, cleaned and put back. While a lens is out, the telescope works with all the others.

How strong is the telescope each time? The numbers can be huge, so only the last six digits are needed.

## Input

The first line has `n`. The second line has the strengths `a[1]` to `a[n]`.

## Output

Print `n` numbers in one line. Number `i` is the strength of the telescope without lens `i`, as the remainder after dividing by `1,000,000`. If no lens is left, the strength is `1`.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ a[i] ≤ 1,000,000,000`
