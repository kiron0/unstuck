import sys
from heapq import heappop, heappush

MOD = 1000000007


def main():
    n, m, *lines = map(int, sys.stdin.buffer.read().split())
    roads = [[] for _ in range(n + 1)]
    for i in range(0, 3 * m, 3):
        roads[lines[i]].append((lines[i + 1], lines[i + 2]))

    never = float("inf")
    best = [never] * (n + 1)
    ways = [0] * (n + 1)
    best[1] = 0
    ways[1] = 1
    heap = [(0, 1)]
    while heap:
        time, at = heappop(heap)
        if time > best[at]:
            continue
        for to, minutes in roads[at]:
            arrive = time + minutes
            if arrive < best[to]:
                best[to] = arrive
                ways[to] = 0
                heappush(heap, (arrive, to))
            if arrive == best[to]:
                ways[to] = (ways[to] + ways[at]) % MOD

    if best[n] == never:
        print(-1)
    else:
        print(best[n], ways[n])


main()
