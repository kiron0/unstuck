import sys


def main():
    _, *pile = map(int, sys.stdin.buffer.read().split())
    stamps = set(pile)

    longest = 0
    for first in stamps:
        if first - 1 in stamps:
            continue
        gap = first + 1
        while gap in stamps:
            gap += 1
        end = gap + 1
        while end in stamps:
            end += 1
        longest = max(longest, end - first)

    print(longest)


main()
