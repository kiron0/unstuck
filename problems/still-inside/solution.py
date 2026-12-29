from functools import reduce
from operator import xor


def main():
    input()
    scans = list(map(int, input().split()))

    mix = reduce(xor, scans)
    digit = mix & -mix
    one = reduce(xor, (badge for badge in scans if badge & digit))
    other = mix ^ one

    print(min(one, other), max(one, other))


main()
