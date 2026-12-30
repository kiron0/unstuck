import sys


def main():
    n, *row = map(int, sys.stdin.buffer.read().split())
    place = n - 2
    while place >= 0 and row[place] >= row[place + 1]:
        place -= 1

    if place < 0:
        print(*sorted(row))
        return
    rest = sorted(row[place:])
    new = rest.pop(next(i for i, number in enumerate(rest) if number > row[place]))
    print(*row[:place], new, *rest)


main()
