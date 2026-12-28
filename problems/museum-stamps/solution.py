import sys
from heapq import heappop, heappush


def main():
    _, money, *museums = map(int, sys.stdin.buffer.read().split())

    visits = []
    for change in museums:
        money += change
        heappush(visits, change)
        if money < 0:
            money -= heappop(visits)

    print(len(visits))


main()
