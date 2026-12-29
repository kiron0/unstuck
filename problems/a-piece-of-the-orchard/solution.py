import sys
from math import gcd


def main():
    _, *numbers = map(int, sys.stdin.buffer.read().split())
    xs, ys = numbers[::2], numbers[1::2]
    sides = list(zip(xs, ys, xs[1:] + xs[:1], ys[1:] + ys[:1]))
    twice = abs(sum(a * d - b * c for a, b, c, d in sides))
    border = sum(gcd(c - a, d - b) for a, b, c, d in sides)
    print((twice - border) // 2 + 1, border)


main()
