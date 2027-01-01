import sys
from heapq import heappop, heappush


def main():
    n, _, limit, *numbers = map(int, sys.stdin.buffer.read().split())
    paths = list(zip(numbers[::3], numbers[1::3], numbers[2::3]))
    near = [[] for _ in range(n + 1)]
    for a, b, count in paths:
        near[a].append((b, count + 1))
        near[b].append((a, count + 1))

    left = [0] * (n + 1)
    known = [False] * (n + 1)
    heap = [(0, 1)]
    reached = 0
    while heap:
        used, hut = heappop(heap)
        if known[hut]:
            continue
        known[hut] = True
        left[hut] = limit - used
        reached += 1
        for other, length in near[hut]:
            if not known[other] and used + length <= limit:
                heappush(heap, (used + length, other))
    print(reached + sum(min(count, left[a] + left[b]) for a, b, count in paths))


main()
