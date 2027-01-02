from functools import reduce
from operator import xor


def main():
    input()
    front = reduce(xor, map(int, input().split()))
    back = reduce(xor, map(int, input().split()))
    print(front & back)


main()
