import sys
from itertools import accumulate
from operator import add


def main():
    n, m, k, *numbers = map(int, sys.stdin.buffer.read().split())

    change = [[0] * (m + 1) for _ in range(n + 1)]
    for r1, c1, r2, c2 in zip(*[iter(numbers)] * 4):
        change[r1 - 1][c1 - 1] += 1
        change[r1 - 1][c2] -= 1
        change[r2][c1 - 1] -= 1
        change[r2][c2] += 1

    layers = [0] * m
    most = cells = 0
    for row in change[:n]:
        layers = list(map(add, layers, accumulate(row[:m])))
        top = max(layers)
        if top > most:
            most, cells = top, 0
        if top == most:
            cells += layers.count(top)

    print(most, cells)


main()
