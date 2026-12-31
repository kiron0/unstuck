import sys


def main():
    n, *colours = map(int, sys.stdin.buffer.read().split())
    there = {}
    back = {}
    for row, (one, other) in enumerate(zip(colours[:n], colours[n:]), 1):
        if there.setdefault(one, other) != other or back.setdefault(other, one) != one:
            print(row)
            return
    print(0)


main()
