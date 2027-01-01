import sys


def main():
    n, size, *sacks = map(int, sys.stdin.buffer.read().split())
    extra = sum(sacks) % size
    last = {0: 0}
    total = 0
    shortest = n
    for place, apples in enumerate(sacks, 1):
        total = (total + apples) % size
        last[total] = place
        before = last.get((total - extra) % size)
        if before is not None and place - before < shortest:
            shortest = place - before
    print(shortest if shortest < n else -1)


main()
