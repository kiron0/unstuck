import sys
from heapq import heappop, heappush


def main():
    n, m, k, *data = map(int, sys.stdin.buffer.read().split())
    lines = [[] for _ in range(n + 1)]
    for a, b, c in zip(*[iter(data)] * 3):
        lines[a].append((b, c))

    visits = [0] * (n + 1)
    prices = []
    heap = [(0, 1)]
    while heap and len(prices) < k:
        price, town = heappop(heap)
        if visits[town] == k:
            continue
        visits[town] += 1
        if town == n:
            prices.append(price)
        for other, cost in lines[town]:
            if visits[other] < k:
                heappush(heap, (price + cost, other))

    print(*(prices or [-1]))


main()
