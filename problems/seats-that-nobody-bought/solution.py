import sys
from bisect import bisect_left


def main():
    n, q, *numbers = map(int, sys.stdin.buffer.read().split())
    before = [seat - i for i, seat in enumerate(numbers[:n], 1)]
    print(*[k + bisect_left(before, k) for k in numbers[n:]])


main()
