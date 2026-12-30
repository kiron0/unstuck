import sys


def lit(count):
    lamps = 0
    half = 1
    while half < count:
        rounds, rest = divmod(count, 2 * half)
        lamps += rounds * half + max(0, rest - half)
        half *= 2
    return lamps


def main():
    a, b = map(int, sys.stdin.read().split())
    print(lit(b + 1) - lit(a))


main()
