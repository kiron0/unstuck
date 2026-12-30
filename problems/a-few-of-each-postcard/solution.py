import sys
from itertools import groupby, islice


def main():
    _, k, *cards = map(int, sys.stdin.buffer.read().split())
    kept = [card for _, group in groupby(cards) for card in islice(group, k)]
    print(len(kept))
    print(*kept)


main()
