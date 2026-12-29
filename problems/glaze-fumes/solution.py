import sys
from collections import Counter


def main():
    n, k, *glazes = map(int, sys.stdin.buffer.read().split())
    pots = list(Counter(glazes).values())
    most = max(pots)
    print(max(n, (most - 1) * (k + 1) + pots.count(most)))


main()
