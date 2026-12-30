import sys
from heapq import heappush, heappushpop


def main():
    _, *piles = map(int, sys.stdin.buffer.read().split())
    bends = []
    cost = 0
    for i, pile in enumerate(piles):
        goal = pile - i
        heappush(bends, -goal)
        cost += -heappushpop(bends, -goal) - goal
    print(cost)


main()
