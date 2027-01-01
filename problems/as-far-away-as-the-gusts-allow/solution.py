import sys
from functools import cmp_to_key


def half(gust):
    x, y = gust
    return y < 0 or (y == 0 and x < 0)


def turn(a, b):
    return half(a) - half(b) or a[1] * b[0] - a[0] * b[1]


def main():
    _, *values = map(int, sys.stdin.read().split())
    gusts = sorted(zip(values[::2], values[1::2]), key=cmp_to_key(turn))
    farthest = 0
    for start in range(len(gusts)):
        x = y = 0
        for dx, dy in gusts[start:] + gusts[:start]:
            x += dx
            y += dy
            distance = x * x + y * y
            if distance > farthest:
                farthest = distance
    print(farthest)


main()
