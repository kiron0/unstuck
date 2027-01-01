import sys
from heapq import heappop, heappush


def main():
    _, road, reach, *numbers = map(int, sys.stdin.buffer.read().split())
    offers = []
    stops = 0
    places = numbers[::2] + [road]
    gifts = numbers[1::2] + [0]
    for place, gift in zip(places, gifts):
        while reach < place:
            if not offers:
                print(-1)
                return
            reach -= heappop(offers)
            stops += 1
        heappush(offers, -gift)
    print(stops)


main()
