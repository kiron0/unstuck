import sys
from heapq import heappop, heappush


def main():
    n, tickets, energy, *heights = map(int, sys.stdin.buffer.read().split())
    rides = []
    for i in range(1, n):
        climb = heights[i] - heights[i - 1]
        if climb <= 0:
            continue
        heappush(rides, climb)
        if len(rides) > tickets:
            energy -= heappop(rides)
            if energy < 0:
                print(i)
                return
    print(n)


main()
