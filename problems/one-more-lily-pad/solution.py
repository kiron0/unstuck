import sys
from collections import Counter


def main():
    rows, columns, *lines = sys.stdin.read().split()
    rows, columns = int(rows), int(columns)
    width = columns + 1
    pond = "".join(line + "#" for line in lines) + "#" * width
    steps = (-width, width, -1, 1)

    field = [0] * len(pond)
    sizes = [0]
    for square, kind in enumerate(pond):
        if kind != "o" or field[square]:
            continue
        name = len(sizes)
        field[square] = name
        open_pads = [square]
        for pad in open_pads:
            for step in steps:
                other = pad + step
                if pond[other] == "o" and not field[other]:
                    field[other] = name
                    open_pads.append(other)
        sizes.append(len(open_pads))

    totals = Counter()
    for square, kind in enumerate(pond):
        if kind == ".":
            near = {field[square + step] for step in steps}
            totals[1 + sum(sizes[name] for name in near)] += 1
    if totals:
        best = max(totals)
        print(best, totals[best])
    else:
        print(rows * columns, 0)


main()
