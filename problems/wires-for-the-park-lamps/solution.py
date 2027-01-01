import sys


def main():
    _, *values = map(int, sys.stdin.read().split())
    dark = list(zip(values[::2], values[1::2]))
    x, y = dark.pop()
    nearest = [float("inf")] * len(dark)
    total = 0
    while dark:
        nearest = [
            min(old, abs(x - a) + abs(y - b)) for old, (a, b) in zip(nearest, dark)
        ]
        wire = min(nearest)
        place = nearest.index(wire)
        total += wire
        nearest[place] = nearest[-1]
        nearest.pop()
        x, y = dark[place]
        dark[place] = dark[-1]
        dark.pop()
    print(total)


main()
