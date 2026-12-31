---
title: Dolls inside dolls
level: medium
topic: stacks
added: 2027-01-01T02:21:00+06:00
summary: An empty doll is worth 1. A doll with others inside is worth twice as much as all of them. What is the row worth?
time: 2
memory: 256
samples: 2
notes:
  - The first doll holds two empty dolls, so it is worth 2 × (1 + 1) = 4. With the empty doll next to it, the row is worth 5.
  - The innermost doll is worth 1, the next one 2, and the outer one 4.
hints:
  - When a doll is closed, what do you need to know to find its value?
  - You need the total of the dolls directly inside it. While it is open, other dolls can open and close. Where can you keep the totals of all dolls that are still open?
  - Use a stack of totals. An open sign puts a new total 0 on top. A closing sign takes the top away, computes the value of this doll, and adds it to the total below.
quiz:
  options: [linked-lists, backtracking, strings]
  tell: >-
    Things open and close, and the last one that was opened is the first one to close. For each open thing, you need a note that you come back to later.
thinking:
  limits: >-
    The row can have 200,000 signs, so dolls can be 100,000 levels deep. The value can have 30,000 digits, and this is why only a remainder is asked for. A recursion can be too deep, so an own stack is better.
  slow: >-
    Find the partner of each open sign by counting, and solve the inside with a recursion. For deep dolls, this reads the same signs again and again.
  pattern: >-
    A doll is finished when its closing sign comes. At this moment, all dolls inside are finished too. So one walk is enough, if you store the unfinished totals.
  build: >-
    Start with the total 0 for the table on which the row stands. For each open sign, push 0. For each closing sign, pop the total of the doll. If the sign directly before was the open one, the doll is empty and worth 1. Otherwise it is worth twice the total. Add this to the new top. At the end, the only number on the stack is the answer.
  corners: >-
    Do not test if the total is 0 to find out if a doll is empty. With remainders, the total of a full doll can be 0 as well. Take the remainder at each addition.
complexity:
  time: O(n)
  space: O(n)
  why: Each sign makes one push or one pop.
method:
  name: One total for each open thing
  spot:
    - Brackets, boxes or folders inside each other
    - The value of an outer thing depends on the inner ones
    - The input is one long row of signs
  steps:
    - Push an empty total when something opens.
    - Pop it when it closes, and compute the value.
    - Add the value to the thing around it.
    - The last total is the answer.
  why: >-
    At each moment, the stack has one total for each doll that is still open, from the outside to the inside. Each total is the sum of the finished dolls directly inside. An open sign adds a new doll with nothing inside, so the total 0 is right. A closing sign always belongs to the last opened doll, which is the one on top. All dolls inside it are finished, so its total is final, and its value follows from the rule. This doll now is a finished doll directly inside the one below it, so the value is added there. All other totals stay the same.
ways:
  - name: Recursion with partners
    time: O(n²)
    note: Look for the partner of each open sign. Good for testing.
  - name: Count the levels
    time: O(n)
    note: Each empty doll with d dolls around it adds 2^d to the result. So you only need the current depth and a power of 2, and no stack at all.
  - name: Stack of totals
    time: O(n)
    note: It also works for other rules, for example three times the inside plus one.
tips:
  - Put a total for the outermost level on the stack before you start. Then the last doll needs no special case.
  - If you store remainders, never use the value 0 as a sign for "nothing here".
  - Before you write a stack, ask what each innermost part adds to the final result. Sometimes a simple sum is enough.
twists:
  - change: A doll with others inside is worth the product of them plus 1.
    then: Push 1 in place of 0, and multiply. The count of levels does not help any more, but the stack does.
  - change: There are three kinds of dolls, and each kind multiplies by another number.
    then: Store the kind together with the total. The rest stays the same.
  - change: You want the value of every single doll in the row.
    then: The value of a doll is known when its closing sign comes. Write it down at this moment, at the place of its open sign.
practice:
  name: Score of Parentheses
  url: https://leetcode.com/problems/score-of-parentheses/
bug:
  hints:
    - In the samples, the values are tiny.
    - What happens to the totals if 60 dolls are inside each other? Can TypeScript store such numbers without mistakes?
  broken: 'open.push(outer + value)'
  fixed: 'open.push((outer + value) % mod)'
  why: Without the remainder, the totals can double at each level. After about 53 levels, they are too large to be stored exactly, and the remainder at the end is wrong.
---
A toymaker sells wooden dolls that can be opened. Inside a doll, there can be other dolls, and there can also be dolls inside these.

A row of dolls is written with two signs. A `(` is the lower half of a doll, and the `)` that belongs to it is the upper half. Everything between them is inside this doll.

An empty doll is worth 1. A doll with others inside is worth twice the value of all dolls that are directly inside it together. The value of a row is the sum of the dolls that stand next to each other on the table.

How much is the whole row worth?

## Input

The first line has `n`. The second line has `n` signs, the row of dolls. Each doll is complete, so all signs match.

## Output

Print the remainder of the value when you divide it by `1,000,000,007`.

## Limits

- `2 ≤ n ≤ 200,000`
