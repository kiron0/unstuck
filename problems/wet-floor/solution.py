import sys


def main():
    rows, columns, *lines = sys.stdin.read().split()
    columns = int(columns)
    room = "".join(lines)
    charger = room.index("P")

    near = []
    for square, kind in enumerate(room):
        around = [square - columns, square + columns]
        if square % columns:
            around.append(square - 1)
        if (square + 1) % columns:
            around.append(square + 1)
        near.append([other for other in around if 0 <= other < len(room) and room[other] != "#"])
    sides = [sum(1 << other for other in around) for around in near]

    known = {}

    def mop(square, dry):
        if square == charger:
            return int(not dry)
        key = square, dry
        if key in known:
            return known[key]
        choices = [other for other in near[square] if dry >> other & 1]
        needed = [
            other
            for other in choices
            if (sides[other] & dry).bit_count() < (1 if other == charger else 2)
        ]
        if len(needed) > 1:
            routes = 0
        else:
            routes = sum(mop(other, dry ^ 1 << other) for other in needed or choices)
        known[key] = routes
        return routes

    door = room.index("D")
    everything = sum(1 << square for square, kind in enumerate(room) if kind != "#")
    print(mop(door, everything ^ 1 << door))


main()
