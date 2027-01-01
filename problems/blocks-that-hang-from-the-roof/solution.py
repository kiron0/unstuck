import sys


def main():
    lines = sys.stdin.read().split("\n")
    h, w, q = map(int, lines[0].split())
    wide = w + 2
    solid = [False] * (wide * (h + 2))
    for row in range(h):
        for column, square in enumerate(lines[row + 1].strip()):
            solid[(row + 1) * wide + column + 1] = square == "#"
    hits = []
    for line in lines[h + 1:h + 1 + q]:
        row, column = map(int, line.split())
        place = row * wide + column
        hits.append((place, solid[place]))
        solid[place] = False

    leader = list(range(len(solid)))
    size = [1] * len(solid)
    roof = 0

    def find(place):
        while leader[place] != place:
            leader[place] = leader[leader[place]]
            place = leader[place]
        return place

    def join(a, b):
        a = find(a)
        b = find(b)
        if a == b:
            return
        if size[a] < size[b]:
            a, b = b, a
        leader[b] = a
        size[a] += size[b]

    def hang(place):
        if place < 2 * wide:
            join(place, roof)
        for other in (place - wide, place - 1, place + 1, place + wide):
            if solid[other]:
                join(place, other)

    for place in range(len(solid)):
        if solid[place]:
            hang(place)
    fallen = []
    for place, real in reversed(hits):
        if not real:
            fallen.append(0)
            continue
        before = size[find(roof)]
        solid[place] = True
        hang(place)
        fallen.append(max(0, size[find(roof)] - before - 1))
    print("\n".join(map(str, reversed(fallen))))


main()
