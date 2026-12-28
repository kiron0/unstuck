import sys
from heapq import heappop, heappush, heappushpop


def main():
    n, *scores = map(int, sys.stdin.buffer.read().split())

    inside = []
    outside = []
    lowest = []
    for i, score in enumerate(scores, 1):
        heappush(outside, -heappushpop(inside, score))
        if len(inside) < (i + 2) // 3:
            heappush(inside, -heappop(outside))
        lowest.append(inside[0])

    print(*lowest)


main()
