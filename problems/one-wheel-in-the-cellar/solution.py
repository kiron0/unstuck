import sys


def main():
    n, k, *prices = map(int, sys.stdin.buffer.read().split())
    empty = [0] * n
    for _ in range(k):
        after = []
        best = 0
        full = -prices[0]
        for price, before in zip(prices, empty):
            if full + price > best:
                best = full + price
            if before - price > full:
                full = before - price
            after.append(best)
        if after == empty:
            break
        empty = after
    print(empty[-1])


main()
