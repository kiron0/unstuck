import sys
from collections import Counter

WIDTH = 5


def pack(prices, k):
    counts = Counter(prices)
    return int.from_bytes(b"".join(counts[price].to_bytes(WIDTH, "little") for price in range(k + 1)), "little")


def main():
    k, n, _, *prices = map(int, sys.stdin.read().split())
    product = pack(prices[:n], k) * pack(prices[n:], k)
    row = product.to_bytes(WIDTH * (2 * k + 2), "little")
    print(*(int.from_bytes(row[WIDTH * total : WIDTH * (total + 1)], "little") for total in range(2, 2 * k + 1)))


main()
