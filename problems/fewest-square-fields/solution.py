import sys
from math import isqrt


def is_square(n):
    return isqrt(n) ** 2 == n


def fields(n):
    if is_square(n):
        return 1
    rest = n
    while rest % 4 == 0:
        rest //= 4
    if rest % 8 == 7:
        return 4
    for side in range(1, isqrt(n // 2) + 1):
        if is_square(n - side * side):
            return 2
    return 3


def main():
    _, *farms = map(int, sys.stdin.read().split())
    print("\n".join(str(fields(n)) for n in farms))


main()
