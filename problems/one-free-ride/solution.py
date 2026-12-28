import sys
from heapq import heappop, heappush


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[0], data[1]
    buses = [[] for _ in range(n)]
    for i in range(2, 2 + 3 * m, 3):
        a, b, price = data[i] - 1, data[i + 1] - 1, data[i + 2]
        buses[a].append((b, price))
        buses[b].append((a, price))

    far = float("inf")
    best = [far] * (2 * n)
    best[0] = 0
    heap = [(0, 0)]
    while heap:
        cost, state = heappop(heap)
        if cost > best[state]:
            continue
        used = state & 1
        for town, price in buses[state >> 1]:
            paid = 2 * town + used
            if cost + price < best[paid]:
                best[paid] = cost + price
                heappush(heap, (cost + price, paid))
            if not used and cost < best[paid + 1]:
                best[paid + 1] = cost
                heappush(heap, (cost, paid + 1))

    print(-1 if best[-1] == far else best[-1])


main()
