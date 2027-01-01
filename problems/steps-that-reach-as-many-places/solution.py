import sys
from math import gcd


def without_common_divisor(size):
    count = rest = size
    factor = 2
    while factor * factor <= rest:
        if rest % factor == 0:
            count -= count // factor
            while rest % factor == 0:
                rest //= factor
        factor += 1
    if rest > 1:
        count -= count // rest
    return count


def main():
    _, *values = map(int, sys.stdin.read().split())
    for a, m in zip(values[::2], values[1::2]):
        print(without_common_divisor(m // gcd(a, m)))


main()
