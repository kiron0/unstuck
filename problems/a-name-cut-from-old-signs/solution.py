import sys
from collections import Counter

PRIME = 1000000007


def main():
    _, *signs, name = sys.stdin.read().split()
    ways = [1] + [0] * len(name)
    for column in zip(*signs):
        counts = Counter(column)
        choices = [counts[letter] for letter in name]
        ways = [1] + [
            (stay + before * choice) % PRIME
            for stay, before, choice in zip(ways[1:], ways, choices)
        ]
    print(ways[-1])


main()
