---
title: All canoes back by evening
level: hard
topic: number-theory
added: 2026-12-30T11:20:00+06:00
summary: Canoes go out and come back all day. You know how the day began. In how many ways can it go on until all are back?
time: 1
memory: 256
samples: 2
notes:
  - After the first two events, no canoe is out. In the last four events, two canoes go out and come back. They go one after the other, or both are out at the same time.
  - With five events, there can never be as many returns as departures.
hints:
  - You know how many events there are in total, and all canoes are back in the end. So how many of the remaining events are departures?
  - Forget the rule for a moment that a canoe can only come back if one is out. Then you only choose which of the remaining events are departures, and that is a simple number. Now you have to take away the wrong orders.
  - In a wrong order, there is a first moment at which one canoe too many has come back. Swap departures and returns after this moment. Where does the day end now? Each such order belongs to exactly one wrong order.
quiz:
  options: [binary-search, stacks, tries]
  tell: >-
    Only the number of orders is asked and not the orders themselves. It is made of numbers of choices, and these are calculated with a remainder of a prime number.
thinking:
  limits: >-
    With a million events, there are far too many orders to list. Even a table with events and canoes would need 10 to the power of 12 entries.
  slow: >-
    Go event by event and keep the number of ways for each number of canoes that are out. That takes n × n steps.
  pattern: >-
    Think of a line that goes up for a departure and down for a return. It must end at zero and never go below it. To count lines that stay above a border, count all lines and take away those that cross it.
  build: >-
    Let out be the number of departures that are still missing, which is n / 2 minus those that you have seen. Of all rest = n - k remaining events, choose which ones are departures. That gives C(rest, out) orders. Now look at a wrong order. After its first step to -1, turn all steps around. It then ends at -2 and not at 0, so it has one departure less. Each order with out - 1 departures comes from exactly one wrong order. So the answer is C(rest, out) - C(rest, out - 1).
  corners: >-
    If n is odd, there is no way. If more than half of all events were departures already, not all canoes can come back in time. After the subtraction, the remainder can be negative, so add the prime number once. If all events are known, the answer is 1 or 0.
complexity:
  time: O(n)
  space: O(n)
  why: The factorials up to n and one inverse are needed. After that, the answer takes a few steps.
method:
  name: Turn the line at the border
  spot:
    - Orders of ups and downs are counted
    - The height may never go below a border
    - Start and end are known
  steps:
    - Count all orders without the border.
    - Take a wrong order and find the first step across the border.
    - Swap ups and downs after it.
    - Count the orders with the new end and subtract them.
  why: >-
    Swapping everything after the first step to -1 is the same as a mirror at the height -1. The end at 0 becomes an end at -2. So every wrong order becomes an order that ends at -2. The other way round, every order that ends at -2 must pass -1, and swapping everything after its first visit there gives back a wrong order that ends at 0. So there are exactly as many wrong orders as orders with one departure less and one return more.
ways:
  - name: Table over events and canoes
    time: O(n²)
    note: Good for a few thousand events, and it still works when there are more rules.
  - name: Mirror at the border
    time: O(n)
    note: Only two numbers of choices are needed.
  - name: Known numbers
    time: O(n)
    note: If no canoe is out at the start, the answers are 1, 1, 2, 5, 14 and so on, the Catalan numbers.
tips:
  - The same numbers count correct rows of brackets, paths on a grid below its diagonal, and trees with two branches at each point.
  - To divide by a number in such a calculation, multiply it with its power p - 2. One power is enough, because the other inverse factorials follow from it.
  - Check your formula with a small table. It takes only a few lines and finds each mistake of one.
twists:
  - change: The shop has only c canoes.
    then: Now there are two borders. Mirror at both of them again and again, and add and subtract in turn. The sum has about n / c parts.
  - change: Some canoes may still be out in the evening.
    then: Add up the results for every possible number of canoes at the end, or find a formula for the sum in the same way.
  - change: The returns are of two kinds, like two kinds of brackets.
    then: The kind of each new departure is free, and its return must fit. So multiply the answer by 2 for each new departure.
practice:
  name: Bracket Sequences II
  url: https://cses.fi/problemset/task/2187
bug:
  hints:
    - In the samples, no canoe is out when your count begins.
    - Two canoes are out, and four events are left. Where does a wrong day end after you have turned it around?
  broken: 'const wrong = choose(out + 1)'
  fixed: 'const wrong = choose(out - 1)'
  why: The broken line takes one departure more and not one less. If no canoe is out at the start, both numbers are equal by chance, so the mistake stays hidden.
---
A small shop at a lake rents out canoes. Each time a canoe goes out or comes back, somebody writes one letter into a book, `o` for out and `b` for back. In the morning, all canoes are in the shop, and there are more than enough of them. A canoe can only come back if it is out.

You know that there are exactly `n` letters in the book in the evening, and that all canoes are back then. But you can only read the first `k` letters.

In how many ways can the book go on?

## Input

The first line has `n` and `k`. The second line has the first `k` letters. Up to there, no more canoes have come back than gone out.

## Output

Print the number of ways to write the other letters, modulo `1,000,000,007`.

## Limits

- `1 ≤ k ≤ n ≤ 1,000,000`
