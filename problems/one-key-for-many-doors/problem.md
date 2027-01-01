---
title: One key for many doors
level: easy
topic: prefix-sums
added: 2027-01-01T12:20:00+06:00
summary: Each door has a number. Find the XOR of all numbers from one door to another, for many questions.
time: 2
memory: 256
samples: 2
notes:
  - From door 1 to door 3, the key is 1 XOR 2 XOR 4 = 7. From door 2 to door 3, it is 2 XOR 4 = 6.
  - Both doors have the same number, so the key for both is 0. The key for door 1 alone is 9.
hints:
  - Reading all doors again for each question is slow. Which results could you prepare before the first question?
  - Prepare the key from door 1 up to each door. How do you get rid of the doors at the beginning that you do not want?
  - A number XOR itself is 0. So XOR the beginning up to the last door with the beginning before the first door. Everything that is in both cancels out.
quiz:
  options: [bits, two-pointers, queues]
  tell: >-
    Many questions about stretches of a row that never changes. Prepare the results for all beginnings, and take two of them for each question.
thinking:
  limits: >-
    There are up to 200,000 doors and 200,000 questions. Reading each stretch from its start to its end can take 40,000,000,000 steps. With prepared beginnings, each question needs one step.
  slow: >-
    For each question, go from the first door to the last one, and join all the numbers.
  pattern: >-
    With sums, you subtract the beginning that is too much. XOR can do the same, and it is even its own way back. To remove a number, you simply use XOR with it once more.
  build: >-
    Let before[i] be the XOR of the first i doors, with before[0] = 0. Each entry is the one before it XOR the next number. For a question from a to b, print before[b] XOR before[a - 1].
  corners: >-
    If the stretch starts at door 1, use before[0], which is 0. A stretch can be a single door. Do not use minus in place of XOR, since the result can be different.
complexity:
  time: O(n + q)
  space: O(n)
  why: One walk prepares all beginnings, and each question looks at two of them.
method:
  name: Two beginnings, and the shared part cancels out
  spot:
    - Many questions about stretches
    - The row does not change
    - The joining of numbers can be undone
  steps:
    - Prepare the result of each beginning.
    - Take the beginning up to the right end.
    - Take out the beginning before the left end.
    - Print what is left.
  why: >-
    XOR looks at each binary digit alone. The digit of the result is 1 exactly if an odd number of the joined numbers have a 1 there. The order does not matter. The beginning up to b holds all doors from 1 to b, and the beginning up to a - 1 holds the doors from 1 to a - 1. If you join both, each of the first a - 1 doors is there twice. Two equal numbers give 0 in every digit, so these doors disappear. What is left is exactly the XOR of the doors from a to b.
ways:
  - name: Read each stretch
    time: O(n × q)
    note: Good for testing.
  - name: Count each digit
    time: O(30 × (n + q))
    note: For each binary digit, count the ones in every beginning. An odd difference gives a 1. It works, but it is 30 times as much work.
  - name: Beginnings with XOR
    time: O(n + q)
    note: All digits at once.
  - name: Tree of parts
    time: O((n + q) × log n)
    note: Only needed if the numbers change between the questions.
tips:
  - Before you use beginnings, ask if the joining can be undone. It works for plus and XOR, but not for the largest value.
  - An entry for the empty beginning saves you a special case for the first door.
  - In TypeScript, XOR has a lower rank than a comparison. So put brackets around it if you compare the result.
twists:
  - change: The numbers of single doors change between the questions.
    then: Use a Fenwick tree with XOR in place of plus.
  - change: Count the stretches whose key is exactly k.
    then: Walk through the beginnings, and look up in a map how often the current one XOR k appeared before.
  - change: The largest number in the stretch is asked.
    then: Beginnings do not help, because a largest value cannot be taken out again. Use a table of doubled stretches.
practice:
  name: XOR Queries of a Subarray
  url: https://leetcode.com/problems/xor-queries-of-a-subarray/
bug:
  hints:
    - In the samples, minus and XOR happen to give the same results.
    - The doors have the numbers 1 and 3. What is the key for the second door alone?
  broken: 'return questions.map(([a, b]) => before[b] - before[a - 1]).join("\n")'
  fixed: 'return questions.map(([a, b]) => before[b] ^ before[a - 1]).join("\n")'
  why: XOR is undone by XOR and not by minus. Both are only the same if no digit has to be borrowed.
---
In an old castle, a long corridor has `n` doors. Each door has a number on it. A guard can open several doors in a row with one single key, if the key has the right number.

To find it, you join the numbers of all these doors with XOR. This works on the binary digits. A digit of the result is `1` if an odd number of the joined numbers have a `1` at this place, and otherwise it is `0`. For example, `6 XOR 3 = 5`, because `110 XOR 011 = 101`. Most languages write it as `^`.

The guard has `q` questions. Each one asks for the key for all doors from door `a` to door `b`, with both of them.

## Input

The first line has `n` and `q`. The second line has the `n` numbers on the doors. Each of the next `q` lines has two numbers `a` and `b`.

## Output

Print the key for each question on a line of its own.

## Limits

- `1 ≤ n, q ≤ 200,000`
- each door has a number from `0` to `1,000,000,000`
- `1 ≤ a ≤ b ≤ n`
