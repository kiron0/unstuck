import sys
from itertools import accumulate


def main():
    _, *lenses = map(int, sys.stdin.buffer.read().split())
    mod = 1_000_000

    def before(row):
        return list(accumulate(row[:-1], lambda total, lens: total * lens % mod, initial=1))

    left = before(lenses)
    right = before(lenses[::-1])[::-1]
    print(*(one * other % mod for one, other in zip(left, right)))


main()
