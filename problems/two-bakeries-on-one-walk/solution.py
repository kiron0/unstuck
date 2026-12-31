import sys


def main():
    _, left, *cakes = map(int, sys.stdin.buffer.read().split())
    best = -1
    for cake in cakes:
        left -= 1
        best = max(best, left + cake)
        left = max(left, cake)
    print(best)


main()
