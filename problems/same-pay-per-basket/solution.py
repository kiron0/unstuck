import sys
from heapq import heapify, heappushpop


def main():
    n, k, *data = map(int, sys.stdin.buffer.read().split())
    people = sorted(zip(data[::2], data[1::2]), key=lambda person: person[1] / person[0])

    team = [-baskets for baskets, _ in people[:k]]
    heapify(team)
    total = -sum(team)
    baskets, wish = people[k - 1]
    best = -(-total * wish // baskets)
    for baskets, wish in people[k:]:
        total += baskets + heappushpop(team, -baskets)
        cost = -(-total * wish // baskets)
        if cost < best:
            best = cost
    print(best)


main()
