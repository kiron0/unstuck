---
title: Letters that hide digits
level: hard
topic: backtracking
added: 2026-12-31T19:23:00+06:00
summary: In a sum, each letter stands for a digit. Count the ways to choose the digits so that the sum is right.
time: 3
memory: 256
samples: 2
notes:
  - The only way is 9567 + 1085 = 10652.
  - One of the ways is 126 + 926 = 1052.
hints:
  - There are at most ten letters. How many ways are there to give them digits, and how long does it take to check each one?
  - Do it as you would on paper, from the right. Which letters do you need to check the last column?
  - Go column by column from the right. In each column, choose digits only for the letters that are new. The last digit of their sum, together with the carry, then decides the letter of the result. If this does not fit, stop at once, and otherwise go on with the new carry.
quiz:
  options: [bitmask-dp, number-theory, hashing]
  tell: >-
    There are few letters and hard rules, and a wrong choice can be seen early. So you choose, check, and take back.
thinking:
  limits: >-
    With ten letters, there are 3,628,800 ways to give out the digits. Adding up five words for each of them is too slow in some languages. But most ways are wrong in the last column already.
  slow: >-
    Try every way to give different digits to the letters, turn each word into a number, and check the sum. For up to seven letters, this is fine.
  pattern: >-
    The last digit of the sum depends only on the last letters, and each further column depends only on its own letters and the carry. So you can check after each column. One wrong column rules out all choices for the letters that are still free.
  build: >-
    Use a search with three values, the column from the right, the word in this column, and the sum so far. If the word has a letter here without a digit, try each free digit. After the last word, the sum gives the digit of the result and the carry. If the result has a letter here, it must have this digit, or be free while the digit is free too. If the result has no letter left, the digit must be 0. After the last column, the carry has to be 0.
  corners: >-
    A word with more than one letter must not start with 0, but a word with only one letter may be 0. The words can be longer than the result, and then there is no way. The same letter can be in a column more than once.
complexity:
  time: O(10! / (10 - k)!)
  space: O(k)
  why: In the worst case, all digits are tried for k letters. But each finished column stops about nine of ten tries, so in practice it is far less.
method:
  name: Choose column by column, check early
  spot:
    - A few unknowns with values from a small set
    - All values have to be different
    - Parts of the rule need only some of the unknowns
  steps:
    - Find an order in which rules can be checked early.
    - Give a value only when it is needed.
    - Let the rule decide a value where it can.
    - Take the choice back after the search returns.
  why: >-
    The sum is right exactly if each column is right, from the right to the left, with the carry passed on. The search goes through the columns in this order. Each letter gets its digit when it appears for the first time, and all free digits are tried, or the only digit that the column allows. So every right way is found, and it is found once, because each choice on the way is different. A branch is only left when a column is wrong or when a rule about digits is broken. Changing letters that come later cannot repair this. So nothing is lost by stopping early.
ways:
  - name: Try all digits, then check
    time: O(10! / (10 - k)! × length)
    note: Easy to write, and good for testing with few letters.
  - name: One number for each letter
    time: O(10! / (10 - k)!)
    note: Add up the place values of each letter, plus for the words and minus for the result. Then look for digits that make this sum 0. This is short, but it checks only at the very end.
  - name: Column by column
    time: much less in practice
    note: The letters of the result cost nothing, because their digits are computed.
tips:
  - In a search, the order of the choices matters more than fast code. Start where a mistake can be seen first.
  - If a value follows from others, compute it. Do not try all of them and check afterwards.
  - Write the step that takes a choice back directly next to the step that makes it.
twists:
  - change: It is a subtraction and not an addition.
    then: Move the negative words to the other side. Then it is a sum again.
  - change: The letters stand for digits in base 16.
    then: Use 16 in place of 10. With many letters, the early checks become even more important.
  - change: It is a multiplication of two words.
    then: The last k columns of the product depend only on the last k letters of both words. So check the product modulo 10, 100, 1,000 and so on.
practice:
  name: Verbal Arithmetic Puzzle
  url: https://leetcode.com/problems/verbal-arithmetic-puzzle/
bug:
  hints:
    - In the samples, every word has at least three letters.
    - The sum is a + a = a. Which digit fits, and is it allowed?
  broken: 'leading.add(word[0])'
  fixed: 'if (word.length > 1) leading.add(word[0])'
  why: A word with only one letter may be 0, because 0 is written with one digit. The broken line forbids 0 for the first letter of every word.
---
In an old puzzle book, there are sums in which all digits have been replaced by letters.

Each letter stands for one digit from `0` to `9`. The same letter always stands for the same digit, and different letters stand for different digits. A number with more than one digit never starts with `0`.

You are given the words of a sum and the word of its result. In how many ways can you choose the digits so that the sum is right?

## Input

The first line has `n`, the number of words that are added. The second line has these `n` words. The third line has the word of the result.

## Output

Print the number of ways to give digits to the letters.

## Limits

- `2 ≤ n ≤ 5`
- each word has from `1` to `7` letters from `a` to `z`
- there are at most `10` different letters in all words together
