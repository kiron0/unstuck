import sys
from heapq import heapify, heappushpop


def main():
    _, k, *values = map(int, sys.stdin.read().split())
    rowers = sorted(zip(values[1::2], values[::2]), reverse=True)
    crew = [power for _, power in rowers[:k]]
    heapify(crew)
    strength = sum(crew)
    best = strength * rowers[k - 1][0]
    for pace, power in rowers[k:]:
        strength += power - heappushpop(crew, power)
        best = max(best, strength * pace)
    print(best)


main()
