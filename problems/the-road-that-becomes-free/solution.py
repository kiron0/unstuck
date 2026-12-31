import sys
from heapq import heappop, heappush


def search(start, roads):
    price = [10**15] * len(roads)
    price[start] = 0
    heap = [(0, start)]
    while heap:
        cost, place = heappop(heap)
        if cost > price[place]:
            continue
        for other, toll in roads[place]:
            if cost + toll < price[other]:
                price[other] = cost + toll
                heappush(heap, (cost + toll, other))
    return price


def main():
    lines = [tuple(map(int, line.split())) for line in sys.stdin.read().strip().split("\n")]
    n, m, _ = lines[0]
    roads = [[] for _ in range(n + 1)]
    for u, v, toll in lines[1 : m + 1]:
        roads[u].append((v, toll))
        roads[v].append((u, toll))
    old = [search(place, roads) for place in range(n + 1)]
    trips = [(old[a], old[b], old[a][b]) for a, b in lines[m + 1 :]]
    best = 10**18
    for u, v, _ in lines[1 : m + 1]:
        total = 0
        for start, end, price in trips:
            one = start[u] + end[v]
            two = start[v] + end[u]
            if two < one:
                one = two
            total += one if one < price else price
        best = min(best, total)
    print(best)


main()
