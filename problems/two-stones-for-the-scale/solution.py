import sys


def find(t, stones):
    first = {}
    for i, stone in enumerate(stones, 1):
        if t - stone in first:
            return first[t - stone], i
        first.setdefault(stone, i)
    return 0, 0


def main():
    _, t, *stones = map(int, sys.stdin.buffer.read().split())
    print(*find(t, stones))


main()
