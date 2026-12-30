import sys
from collections import Counter


def main():
    r, c, *rows = sys.stdin.read().split()
    r, c = int(r), int(c)
    wide = r + c
    coloured = {y * wide + x for y, row in enumerate(rows) for x, sign in enumerate(row) if sign == "#"}

    def name_of(spots):
        ys = [spot // wide for spot in spots]
        xs = [spot % wide for spot in spots]
        top, low, left, right = min(ys), max(ys), min(xs), max(xs)
        downs = [y - top for y in ys], [low - y for y in ys]
        overs = [x - left for x in xs], [right - x for x in xs]
        forms = []
        for down in downs:
            for over in overs:
                forms.append(sorted([y * wide + x for y, x in zip(down, over)]))
                forms.append(sorted([x * wide + y for y, x in zip(down, over)]))
        return tuple(min(forms))

    names = Counter()
    while coloured:
        spots = [coloured.pop()]
        for spot in spots:
            for near in (spot - 1, spot + 1, spot - wide, spot + wide):
                if near in coloured:
                    coloured.remove(near)
                    spots.append(near)
        names[name_of(spots)] += 1
    print(len(names), max(names.values()))


main()
