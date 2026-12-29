import sys
from functools import reduce
from operator import xor


def main():
    n, *steps = map(int, sys.stdin.buffer.read().split())
    if n % 2:
        steps.append(0)
    odd, even = steps[::2], steps[1::2]
    x = reduce(xor, odd)
    moves = 0
    if x:
        moves = sum((barrels ^ x) - barrels <= above for barrels, above in zip(odd, even))
    print(moves)


main()
