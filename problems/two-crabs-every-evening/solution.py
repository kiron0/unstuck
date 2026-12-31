import sys
from heapq import heapify, heappop, heappush


def main():
    _, *strengths = map(int, sys.stdin.buffer.read().split())
    crabs = [-strength for strength in strengths]
    heapify(crabs)
    fights = 0
    while len(crabs) > 1:
        first = heappop(crabs)
        second = heappop(crabs)
        fights += 1
        if first < second:
            heappush(crabs, first - second)
    print(-crabs[0] if crabs else 0, fights)


main()
