import sys
from math import gcd


def main():
    n, m, first, second = sys.stdin.read().split()
    if first + second != second + first:
        print("-")
    else:
        print(first[:gcd(int(n), int(m))])


main()
