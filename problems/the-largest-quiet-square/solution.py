import sys


def main():
    first, *rows = sys.stdin.read().strip().split("\n")
    _, w, limit = map(int, first.split())
    totals = [[0] * (w + 1)]
    best = 0
    for r, row in enumerate(rows, 1):
        above = totals[-1]
        here = [0]
        running = 0
        for ants, higher in zip(map(int, row.split()), above[1:]):
            running += ants
            here.append(running + higher)
        totals.append(here)
        side = best + 1
        if r < side:
            continue
        top = totals[r - side]
        for c in range(side, w + 1):
            if here[c] - top[c] - here[c - side] + top[c - side] <= limit:
                best = side
                break
    print(best)


main()
