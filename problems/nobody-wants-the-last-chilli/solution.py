import sys
from functools import reduce
from operator import xor


def count(bowls):
    if max(bowls) == 1:
        return 0 if len(bowls) % 2 else len(bowls)
    total = reduce(xor, bowls)
    return sum(bowl ^ total < bowl for bowl in bowls)


def main():
    lines = sys.stdin.read().split("\n")
    q = int(lines[0])
    for i in range(q):
        print(count(list(map(int, lines[2 * i + 2].split()))))


main()
