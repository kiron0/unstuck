import sys
from collections import Counter


def selections(prices):
    pairs = [(0, 0)]
    for price in prices:
        pairs += [(total + price, size + 1) for total, size in pairs]
    return pairs


def main():
    n, k, x, *prices = map(int, sys.stdin.read().split())

    left = Counter(selections(prices[: n // 2]))
    print(sum(left[x - total, k - size] for total, size in selections(prices[n // 2 :])))


main()
