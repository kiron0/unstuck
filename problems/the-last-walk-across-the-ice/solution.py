import sys


def main():
    numbers = list(map(int, sys.stdin.read().split()))
    rows, columns = numbers[:2]
    wide = columns + 2
    upper, lower = 0, wide * (rows + 2) - 1
    parent = list(range(lower + 1))
    frozen = [False] * (lower + 1)

    def find(place):
        while parent[place] != place:
            parent[place] = parent[parent[place]]
            place = parent[place]
        return place

    for day in range(rows * columns - 1, -1, -1):
        row = numbers[2 * day + 2]
        square = row * wide + numbers[2 * day + 3]
        frozen[square] = True
        for neighbour in (square - wide, square - 1, square + 1, square + wide):
            if frozen[neighbour]:
                parent[find(square)] = find(neighbour)
        if row == 1:
            parent[find(square)] = find(upper)
        if row == rows:
            parent[find(square)] = find(lower)
        if find(upper) == find(lower):
            print(day)
            return


main()
