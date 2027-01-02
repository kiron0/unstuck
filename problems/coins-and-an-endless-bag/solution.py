import sys
from functools import reduce
from operator import xor


def main():
    h, w = map(int, input().split())
    lines = [[] for _ in range(h + w - 1)]
    for y in range(h):
        for x, coins in enumerate(map(int, sys.stdin.readline().split())):
            lines[y + x].append(coins)
    for line in lines:
        total = reduce(xor, line)
        if total:
            print(sum(coins ^ total < coins for coins in line))
            return
    print(0)


main()
