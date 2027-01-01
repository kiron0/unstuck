import sys


def main():
    sys.setrecursionlimit(10000)
    size, *rows = sys.stdin.read().split("\n", 1)
    w = int(size.split()[1])
    width = w + 2
    floor = "#" * width + "".join(f"#{row}#" for row in rows[0].split()) + "#" * width
    partners = [-1] * len(floor)
    asked = [-1] * len(floor)

    def find_partner(dark, current):
        for light in (dark + 1, dark + width, dark - 1, dark - width):
            if floor[light] == "#" or asked[light] == current:
                continue
            asked[light] = current
            if partners[light] < 0 or find_partner(partners[light], current):
                partners[light] = dark
                return True
        return False

    count = 0
    for tile, sign in enumerate(floor):
        if sign == "." and (tile // width + tile % width) % 2 == 0:
            count += find_partner(tile, tile)
    print(count)


main()
