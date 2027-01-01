import sys
from functools import reduce
from operator import xor


def main():
    _, *plates = map(int, sys.stdin.buffer.read().split())
    total = reduce(xor, plates)
    for number, biscuits in enumerate(plates, 1):
        left = biscuits ^ total
        if left < biscuits:
            print(number, biscuits - left)
            return
    print(-1)


main()
