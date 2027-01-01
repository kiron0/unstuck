import sys


def main():
    n, *values = map(int, sys.stdin.read().split())
    changes = [0] + [wanted - now for now, wanted in zip(values[:n], values[n:])] + [0]
    print(sum(max(0, b - a) for a, b in zip(changes, changes[1:])))


main()
