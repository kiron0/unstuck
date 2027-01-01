import sys
from itertools import accumulate


def main():
    n, q, *values = map(int, sys.stdin.read().split())
    origin = [0, 0] + values[:n - 1]
    inside = [[] for _ in range(n + 1)]
    for hall in range(2, n + 1):
        inside[origin[hall]].append(hall)

    order = []
    places = [0] * (n + 1)
    depths = [0] * (n + 1)
    waiting = [1]
    while waiting:
        hall = waiting.pop()
        places[hall] = len(order)
        order.append(hall)
        for following in inside[hall]:
            depths[following] = depths[hall] + 1
            waiting.append(following)

    sizes = [1] * (n + 1)
    for hall in reversed(order):
        sizes[origin[hall]] += sizes[hall]

    row = [depths[hall] for hall in order]
    front = [0] + list(accumulate(row, max))
    back = list(accumulate(reversed(row), max))[::-1] + [0]
    print(*(max(front[places[hall]], back[places[hall] + sizes[hall]]) for hall in values[n - 1:]))


main()
