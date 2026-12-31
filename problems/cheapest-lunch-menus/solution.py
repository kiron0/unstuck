import sys
from heapq import heappop, heappush


def main():
    n, m, k, *numbers = map(int, sys.stdin.read().split())
    dishes = sorted(numbers[:n])
    sweets = sorted(numbers[n:])
    heap = [(dishes[0] + sweets[0], 0, 0)]
    prices = []
    for _ in range(k):
        price, dish, sweet = heappop(heap)
        prices.append(price)
        if sweet + 1 < m:
            heappush(heap, (dishes[dish] + sweets[sweet + 1], dish, sweet + 1))
        if not sweet and dish + 1 < n:
            heappush(heap, (dishes[dish + 1] + sweets[0], dish + 1, 0))
    print(*prices)


main()
