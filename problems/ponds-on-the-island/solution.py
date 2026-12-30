import sys


def main():
    first, *rows = sys.stdin.read().split("\n")
    h, w = map(int, first.split())
    wide = w + 2
    water = bytearray(wide * (h + 2))
    for i, row in enumerate(rows[:h], 1):
        for j, letter in enumerate(row, 1):
            water[i * wide + j] = letter == "."

    def fill(start):
        if not water[start]:
            return 0
        water[start] = 0
        found = [start]
        for square in found:
            for near in (square - wide, square + wide, square - 1, square + 1):
                if water[near]:
                    water[near] = 0
                    found.append(near)
        return len(found)

    for i in range(1, h + 1):
        fill(i * wide + 1)
        fill(i * wide + w)
    for j in range(1, w + 1):
        fill(wide + j)
        fill(h * wide + j)

    sizes = [fill(square) for square, wet in enumerate(water) if wet and water[square]]
    print(len(sizes), max(sizes, default=0))


main()
