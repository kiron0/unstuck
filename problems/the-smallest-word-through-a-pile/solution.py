import sys
from itertools import accumulate


def main():
    row = sys.stdin.readline().strip()
    smallest = list(accumulate(reversed(row), min))[::-1] + ["~"]
    pile = []
    word = []
    for letter, rest in zip(row, smallest[1:]):
        pile.append(letter)
        while pile and pile[-1] <= rest:
            word.append(pile.pop())
    print("".join(word))


main()
