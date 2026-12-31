import sys
from itertools import groupby


def main():
    _, *notes = map(int, sys.stdin.buffer.read().split())
    steps = (after > before for before, after in zip(notes, notes[1:]) if after != before)
    print(1 + sum(1 for _ in groupby(steps)))


main()
