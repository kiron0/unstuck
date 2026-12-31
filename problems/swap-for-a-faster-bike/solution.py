import sys
from heapq import heappop, heappush


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    bikes = [0] + data[2 : 2 + n]
    roads = [[] for _ in range(n + 1)]
    for i in range(2 + n, len(data), 3):
        u, v, length = data[i : i + 3]
        roads[u].append((v, length))
        roads[v].append((u, length))
    fastest = [1001] * (n + 1)
    heap = [(0, bikes[1], 1)]
    while heap:
        time, slow, town = heappop(heap)
        if town == n:
            print(time)
            return
        if slow >= fastest[town]:
            continue
        fastest[town] = slow
        for other, length in roads[town]:
            bike = min(slow, bikes[other])
            if bike < fastest[other]:
                heappush(heap, (time + length * slow, bike, other))


main()
