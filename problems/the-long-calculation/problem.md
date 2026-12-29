---
title: The long calculation
level: hard
topic: stacks
added: 2026-12-30T05:20:00+06:00
summary: A line has plus, minus, times and many brackets inside each other. Work it out without any help.
time: 1
memory: 256
samples: 2
notes:
  - The bracket is 5, five times 4 is 20, and 20 - 5 is 15.
  - First 3 * 7 = 21, then 10 - 21 + 6 = -5. The remainder of -5 is 1,000,003 - 5.
hints:
  - Begin without brackets. When you read "2 + 3", why can you not add at once? What could still come?
  - Keep two values, the sum of all finished products, and the product that is still open. A number goes into the product. A plus or minus closes the product.
  - An open bracket starts a new calculation, and the old one has to wait. Put its two values on a stack. When the bracket closes, its result is just a number for the calculation on top of the stack.
quiz:
  options: [queues, union-find, binary-search]
  tell: >-
    The bracket that was opened last is closed first. So the calculations that wait must come back in the opposite order.
thinking:
  limits: >-
    The line has up to 200,000 characters. Searching for the innermost bracket again and again can take 20 billion steps.
  slow: >-
    Look for a bracket without another one inside, work it out, put the result in its place, and begin again.
  pattern: >-
    Everything in a bracket is a calculation of its own, and it ends before the outer one goes on. This is the order of a stack.
  build: >-
    Keep the sum of the finished products and the open product, which starts as 1. For a number, multiply the open product by it. For a plus, add the product to the sum, and start a new product with 1. For a minus, do the same, but start with -1. For an opening bracket, put both values on the stack and start again with 0 and 1. For a closing bracket, sum plus product is the result. Take the old values back, and multiply their product by it.
  corners: >-
    Brackets can be 100,000 levels deep, so a function that calls itself may crash. A number can have several digits. After a minus, the whole product or bracket is subtracted. In many languages, the remainder of a negative number is negative, so correct it at the end.
complexity:
  time: O(n)
  space: O(n)
  why: Each character is read once, and each bracket goes on the stack once and leaves it once.
method:
  name: Let the outer one wait
  spot:
    - Brackets or other things inside each other
    - The inner part must be finished first
    - Some signs bind more strongly than others
  steps:
    - Keep the finished sum and the open product.
    - Save both when a bracket opens.
    - Close the product at plus, minus and closing brackets.
    - Hand the result of a bracket to the one that waits.
  why: >-
    At each moment, the value of what you have read in the current bracket is the sum plus the open product. A number or a bracket after a times sign only changes the last product, and this is exactly the open one. A plus or minus sign means that nothing can change this product any more, so it can go into the sum. The sign of a minus stays in the new product, and so it counts for all factors of it. The stack holds the open brackets from the outside to the inside, so the top one is always the one that needs the result.
ways:
  - name: Replace inner brackets
    time: O(n²)
    note: Easy to understand, and good for checking short lines.
  - name: One function for each level
    time: O(n)
    note: Sum, product and factor call each other. This is clear and easy to extend, but deep brackets are dangerous.
  - name: Sum and product on a stack
    time: O(n)
    note: Only two values for each open bracket.
  - name: Two stacks for numbers and signs
    time: O(n)
    note: Before a sign goes on the stack, work out all signs there that bind at least as strongly. This is good for many kinds of signs.
tips:
  - Split the text into numbers and signs first. The rest gets much easier.
  - To handle a minus, multiply the new product by -1 in place of remembering a sign.
  - If something waits until something newer is finished, think of a stack.
twists:
  - change: There is also a sign for powers, which binds more strongly than times.
    then: Use two stacks. For powers, the right one is worked out first, so 2^3^2 is 2^9.
  - change: A minus can also stand in front of a number or bracket, like in 3 * -2.
    then: If a minus comes after another sign or an opening bracket, multiply the open product by -1.
  - change: The line has letters, and you get values for them many times.
    then: Turn the line once into a list with the signs after their numbers. Such a list can be worked out quickly, again with a stack.
practice:
  name: Basic Calculator
  url: https://leetcode.com/problems/basic-calculator/
bug:
  hints:
    - In the samples, there is no minus or times sign in front of a bracket.
    - What is 10-(2+3)? Work it out by hand, and then follow the program.
  broken: '[total, part] = [0, part]'
  fixed: '[total, part] = [0, 1]'
  why: The broken line takes the open product into the bracket. Then it is multiplied with the first number there, and with the whole bracket once more at the end.
---
In the attic, you find a machine from old times. You type in a long calculation, and it turns its wheels for hours. Then it shows the result.

A calculation has whole numbers, the signs `+`, `-` and `*`, and round brackets. As usual, brackets come first, then `*`, and then `+` and `-` from left to right.

The wheels can only show numbers from `0` to `1,000,002`. So the machine shows the remainder of the result when it is divided by `1,000,003`. If the result is negative, it adds `1,000,003` until the number fits.

What does the machine show?

## Input

One line with the calculation. There are no spaces. There is a sign between two neighbouring numbers or brackets, and no number has a sign of its own.

## Output

Print the number that the machine shows.

## Limits

- the line has from `1` to `200,000` characters
- each number is from `0` to `1,000,000` and has no zeros in front
