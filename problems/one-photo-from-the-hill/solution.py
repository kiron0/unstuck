import sys
from math import atan2


def main():
    n, *data = map(int, sys.stdin.buffer.read().split())
    towers = sorted(zip(data[::2], data[1::2]), key=lambda tower: atan2(tower[1], tower[0]))
    towers += towers
    best = 0
    to = 0
    for start in range(n):
        x, y = towers[start]
        to = max(to, start)
        while to < start + n:
            a, b = towers[to]
            if x * b < y * a or x * a + y * b < 0:
                break
            to += 1
        if to - start > best:
            best = to - start
    print(best)


main()
