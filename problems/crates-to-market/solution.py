import sys
from heapq import heappop, heappush


def main():
    n, m, k, *data = map(int, sys.stdin.buffer.read().split())
    leaving = [[] for _ in range(n + 1)]
    target, room, prices = [], [], []
    for a, b, r, c in zip(*[iter(data)] * 4):
        leaving[a].append(len(target))
        leaving[b].append(len(target) + 1)
        target += b, a
        room += r, 0
        prices += c, -c

    shift = [0] * (n + 1)
    total = 0
    while k:
        best = [float("inf")] * (n + 1)
        used = [-1] * (n + 1)
        best[1] = 0
        heap = [(0, 1)]
        while heap:
            price, town = heappop(heap)
            if price > best[town]:
                continue
            for edge in leaving[town]:
                other = target[edge]
                cost = price + prices[edge] + shift[town] - shift[other]
                if room[edge] and cost < best[other]:
                    best[other] = cost
                    used[other] = edge
                    heappush(heap, (cost, other))
        if used[n] < 0:
            break
        far = max(cost for cost in best if cost < float("inf"))
        for town in range(1, n + 1):
            shift[town] += min(best[town], far)

        way = []
        town = n
        while town != 1:
            way.append(used[town])
            town = target[used[town] ^ 1]
        crates = min([k] + [room[edge] for edge in way])
        for edge in way:
            room[edge] -= crates
            room[edge ^ 1] += crates
        k -= crates
        total += crates * (shift[n] - shift[1])

    print(-1 if k else total)


main()
