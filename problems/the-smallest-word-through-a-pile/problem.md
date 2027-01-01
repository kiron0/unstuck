---
title: The smallest word through a pile
level: medium
topic: stacks
added: 2027-01-01T06:20:00+06:00
summary: Letters go onto a pile one by one, and from its top into a new word. Make this word come first in the alphabet.
time: 2
memory: 256
samples: 2
notes:
  - Put c and a on the pile and take a. Then put d and b on the pile, and take b, d and c.
  - Here, each letter is taken right after it was put on the pile.
hints:
  - The first letter of the new word is the most important one. Which letters can it be?
  - It can be any letter that you put on the pile, so the smallest letter of all is possible. After you have taken it, either the top of the pile or a letter from the rest can be next. Which one do you want?
  - Take the top if no letter in the rest is smaller. Otherwise, put the next letter on the pile. Compute the smallest letter of each rest before you begin.
quiz:
  options: [queues, strings, greedy]
  tell: >-
    Only the top of a pile can be reached, and what came last leaves first. The question is only when to take it.
thinking:
  limits: >-
    The word has up to 200,000 letters. At each moment, you need the smallest letter of the rest. Searching for it again and again can take 20,000,000,000 steps.
  slow: >-
    Try both moves at each moment, put or take, and keep the smallest word. The number of ways grows extremely fast.
  pattern: >-
    In the alphabet, an earlier letter of the word beats all later ones. So you can decide letter by letter. The next letter of the word is either the top or something from the rest, and the smaller one wins.
  build: >-
    Go through the word from the back, and store for each place the smallest letter from there to the end. Then go through the word from the front. Put each letter on the pile. After that, take letters from the top as long as the top is not larger than the smallest letter of the rest.
  corners: >-
    If the top is equal to the smallest letter of the rest, take it at once. If nothing is left, take everything from the pile. All letters can be equal.
complexity:
  time: O(n)
  space: O(n)
  why: Each letter goes onto the pile once and leaves it once, and the smallest letters are computed in one walk.
method:
  name: Take the top if nothing better can come
  spot:
    - Items pass through a pile
    - The result should be as small as possible in alphabetical order
    - Only the order of moves can be chosen
  steps:
    - Compute the smallest item of each rest.
    - Put the next item on the pile.
    - Take the top as long as the rest has nothing smaller.
    - At the end, empty the pile.
  why: >-
    The next letter of the new word is either the top of the pile or a letter from the rest. The letters deeper in the pile are blocked by the top. If the rest has a smaller letter than the top, you can bring this letter into the word next, so taking the top would be worse. If the top is smaller than everything in the rest, taking it is the only way to get the smallest next letter. And if the two are equal, take the top. This is never worse, because after it, the pile is shorter and the whole rest is still there. You could still put the equal letter on the pile and take it right away. So you have at least the same choices. As each letter is the best possible one, the whole word is too.
ways:
  - name: Try all moves
    time: exponential
    note: Good for testing short words.
  - name: Search the rest each time
    time: O(n²)
    note: The same rule without preparation.
  - name: Count the letters
    time: O(n)
    note: Keep a count of each letter in the rest. The smallest letter with a count above 0 only moves up in the alphabet.
  - name: Smallest letter of each rest
    time: O(n)
    note: One walk from the back prepares everything.
tips:
  - For the first word in the alphabet, decide from left to right. The first letter that can be smaller always wins.
  - Something like "the smallest item from here to the end" is prepared with one walk from the back.
  - Think about equal letters on their own. This is where such rules often break.
twists:
  - change: The pile has room for only k letters.
    then: If the pile is full, you must take the top. So look only as far ahead as there is room.
  - change: There is a queue in place of the pile.
    then: The order cannot change at all. The new word is always the old one.
  - change: You want the last word in the alphabet.
    then: Compute the largest letter of each rest, and take the top if it is not smaller.
practice:
  name: Minimal string
  url: https://codeforces.com/problemset/problem/797/C
bug:
  hints:
    - In the samples, all letters of a word are different.
    - Take the word "aba" and play the moves. After the first a is on the pile, what is the smallest letter of the rest?
  broken: 'while (pile.length > 0 && pile[pile.length - 1] < smallest[i + 1]) word.push(pile.pop()!)'
  fixed: 'while (pile.length > 0 && pile[pile.length - 1] <= smallest[i + 1]) word.push(pile.pop()!)'
  why: If the top is equal to the smallest letter of the rest, it has to be taken now. The broken line waits, and larger letters are put on top of it.
---
In a game, some tiles with letters lie in a row. They form a word. You have to take them from left to right and can put them only on one pile.

There are two kinds of moves:

- put the next tile of the row on top of the pile
- take the top tile of the pile, and add it to the end of a new word

The game ends when all tiles are in the new word. Of all possible new words, you want the one that comes first in the alphabet.

What is this word?

## Input

The first line has the word.

## Output

Print the new word that comes first in alphabetical order.

## Limits

- the word has from `1` to `200,000` letters
- all letters are from `a` to `z`
