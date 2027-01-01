import sys
from functools import reduce
from operator import or_


def main():
    mod = 1000000007
    n, *numbers = map(int, sys.stdin.buffer.read().split())
    print(reduce(or_, numbers) * pow(2, n - 1, mod) % mod)


main()
