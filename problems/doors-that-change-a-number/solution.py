import sys


def main():
    _, *doors = map(int, sys.stdin.read().split())
    best = worst = 1
    record = doors[0]
    for door in doors:
        ends = (door, best * door, worst * door)
        best = max(ends)
        worst = min(ends)
        record = max(record, best)
    print(record)


main()
