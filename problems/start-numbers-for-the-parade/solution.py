import sys
from heapq import heapify, heappop, heappush


def main():
    n, m, *values = map(int, sys.stdin.read().split())
    before = [[] for _ in range(n + 1)]
    after = [0] * (n + 1)
    for a, b in zip(values[::2], values[1::2]):
        before[b].append(a)
        after[a] += 1

    waiting = [-group for group in range(1, n + 1) if after[group] == 0]
    heapify(waiting)
    numbers = [0] * (n + 1)
    for number in range(n, 0, -1):
        group = -heappop(waiting)
        numbers[group] = number
        for other in before[group]:
            after[other] -= 1
            if after[other] == 0:
                heappush(waiting, -other)
    print(*numbers[1:])


main()
