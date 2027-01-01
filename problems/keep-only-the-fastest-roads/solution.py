import sys
from heapq import heappop, heappush


def main():
    n, m, start, *values = map(int, sys.stdin.read().split())
    links = [[] for _ in range(n + 1)]
    for a, b, length in zip(values[::3], values[1::3], values[2::3]):
        links[a].append((b, length))
        links[b].append((a, length))

    distances = [float("inf")] * (n + 1)
    distances[start] = 0
    waiting = [(0, start)]
    while waiting:
        distance, town = heappop(waiting)
        if distance > distances[town]:
            continue
        for other, length in links[town]:
            total = distance + length
            if total < distances[other]:
                distances[other] = total
                heappush(waiting, (total, other))

    print(sum(
        min(length for other, length in links[town] if distances[other] + length == distances[town])
        for town in range(1, n + 1)
        if town != start
    ))


main()
