import sys
from math import gcd


def main():
    _, *groups = map(int, sys.stdin.buffer.read().split())
    old, new = [], []
    fresh = best = start = size = 0
    for last, group in enumerate(groups, 1):
        new.append(group)
        fresh = gcd(fresh, group)
        size += 1
        while gcd(old[-1] if old else 0, fresh) == 1:
            if not old:
                divisor = 0
                while new:
                    divisor = gcd(divisor, new.pop())
                    old.append(divisor)
                fresh = 0
            old.pop()
            size -= 1
        if size > best:
            best = size
            start = last - size + 1
    print(*([best, start] if best else [0]))


main()
