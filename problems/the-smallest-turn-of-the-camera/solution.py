import sys
from math import atan2


def main():
    n, *numbers = map(int, sys.stdin.buffer.read().split())
    towers = list(zip(numbers[::2], numbers[1::2], range(1, n + 1)))
    towers.sort(key=lambda tower: atan2(tower[1], tower[0]))
    best = None
    for i, (x, y, name) in enumerate(towers):
        px, py, other = towers[i - 1]
        dot = x * px + y * py
        rise = abs(x * py - y * px)
        pair = (min(name, other), max(name, other))
        if best is not None:
            side = dot * best[1] - rise * best[0]
            if side < 0 or (side == 0 and pair >= best[2]):
                continue
        best = (dot, rise, pair)
    print(*best[2])


main()
