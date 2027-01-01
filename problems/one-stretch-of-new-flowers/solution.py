import sys
from collections import Counter


def main():
    n, m, *flowers = map(int, sys.stdin.buffer.read().split())
    surplus = {kind: count - n // m for kind, count in Counter(flowers).items() if count > n // m}
    missing = sum(surplus.values())
    if missing == 0:
        print(0)
        return
    shortest = n
    left = 0
    for right, kind in enumerate(flowers):
        if kind in surplus:
            if surplus[kind] > 0:
                missing -= 1
            surplus[kind] -= 1
        while missing == 0:
            shortest = min(shortest, right - left + 1)
            kind = flowers[left]
            left += 1
            if kind in surplus:
                surplus[kind] += 1
                if surplus[kind] > 0:
                    missing += 1
    print(shortest)


main()
