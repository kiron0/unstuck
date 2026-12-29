---
title: Faded signs
level: medium
topic: backtracking
added: 2026-12-29T10:17:00+06:00
summary: On an old school board, only the digits and the result can still be read. How many ways to put the signs back are there?
time: 2
memory: 256
samples: 2
notes:
  - Both 1 + 2 + 3 and 1 × 2 × 3 give 6.
  - Both 1 × 0 + 5 and 10 - 5 give 5. The way 1 × 05 is not allowed, because no number starts with a zero.
hints:
  - Between two digits, there are four choices, nothing or one of three signs. How many ways is that for ten digits?
  - Build the row from left to right, one number at a time, and keep its value so far. Plus and minus are easy. What does a × change that comes after a plus?
  - Also keep the last part, which is the last product with its sign. For a ×, take this part out of the value, multiply it by the new number, and put it back.
quiz:
  options: [prefix-sums, heaps, union-find]
  tell: >-
    There are at most ten digits, and each gap between them has four choices. All ways together are few enough to try.
thinking:
  limits: >-
    Ten digits have nine gaps with four choices each. That makes 262,144 rows, so you can try all of them. The values can be as large as 9,999,999,999, which does not fit into 32 bits.
  slow: >-
    Write down each finished row as text and work out its value afterwards. That is still fast enough here, but you need a second piece of code that knows that × comes first.
  pattern: >-
    Many small choices, one after another, and each finished row must be checked. That is backtracking. The good part is to carry the value along, so that nothing is worked out twice.
  build: >-
    A call knows where the next number starts, the value so far and the last part. Try each possible end of the next number. For a plus, add the number, and it becomes the last part. For a minus, the last part is the number with a minus. For a ×, the new part is the last part times the number, and the value changes by the difference. At the end of the digits, compare the value with the result.
  corners: >-
    The first number has no sign in front of it. A number with more than one digit cannot start with 0, but the number 0 itself is allowed. After a minus, the last part is negative, so 9 - 2 × 3 is 3 and not 21. The result on the board can be negative or zero.
complexity:
  time: O(4ⁿ)
  space: O(n)
  why: Each of the n - 1 gaps has four choices, and the calls go at most n levels deep.
method:
  name: Backtracking with a value and a last part
  spot:
    - Signs or brackets must be placed into a short row
    - × comes before + and -
    - The row is short, about 10 or 12 digits
  steps:
    - Choose the next number, one digit longer each time.
    - For each sign, work out the new value and the new last part.
    - For a ×, undo the last part first, and then add the new product.
    - At the end of the row, compare the value with the goal.
  why: >-
    Each row can be read as a sum of products, some with a minus. When you read it from left to right, all products except the last one are finished and will never change. Only the last one can grow. So the value of the finished products and the last product describe the whole row, and a new × only changes the last one.
ways:
  - name: Build all rows as text and work them out
    time: O(n × 4ⁿ)
    note: Two simple steps, and good for checking.
  - name: Backtracking with a value and a last part
    time: O(4ⁿ)
    note: The usual way. Nothing is worked out twice.
  - name: Split at plus and minus, with stored counts
    time: depends on the number of different values
    note: For longer rows. Count how often each value appears for each beginning.
tips:
  - Handle the first number on its own. Otherwise a row could start with a sign.
  - Stop after the number 0 when a number starts with a zero. This one line keeps out all numbers such as 05.
  - Pass the value and the last part as arguments. Then there is nothing to undo after a call.
twists:
  - change: Print all rows, and not only how many there are.
    then: Pass the text of the row along, and store it when the value fits.
  - change: The teacher also used ÷ for divisions without a rest.
    then: Divide the last part by the new number, if it is not 0 and nothing is left over.
  - change: You can also add brackets.
    then: Then each part of the row has its own set of possible values. Split the row at each place, and combine the values of both sides.
practice:
  name: Expression Add Operators
  url: https://leetcode.com/problems/expression-add-operators/
bug:
  hints:
    - In the samples, no product comes directly after a minus in a way that changes the count.
    - What is 9 - 2 × 3? Follow the value and the last part step by step.
  broken: 'walk(end, value - number, number)'
  fixed: 'walk(end, value - number, -number)'
  why: The broken line forgets the minus in the last part. A × after it then takes out and puts back the wrong value.
---
On an old school board, there was a calculation with its result. The digits are still there, but all signs between them have faded.

There were only the signs `+`, `-` and `×`. Between two digits, there was one of these signs or nothing. Digits with nothing between them form one number. No number with more than one digit started with `0`, and there was no sign in front of the first digit. As always, `×` comes before `+` and `-`.

In how many ways can you put the signs back, so that the result is right?

## Input

The first line has the digits, without spaces. The second line has the result `t`.

## Output

Print the number of ways.

## Limits

- there are from `1` to `10` digits
- `-10,000,000,000 ≤ t ≤ 10,000,000,000`
