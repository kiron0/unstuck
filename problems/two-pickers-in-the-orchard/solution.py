import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c = data[:2]
    rows = [data[2 + i * c : 2 + (i + 1) * c] for i in range(r)]
    never = -(10**9)
    edge = [never] * c
    best = [edge[:] for _ in range(c)]
    best[0][c - 1] = rows[0][0] + rows[0][c - 1]
    for trees in rows[1:]:
        wide = [list(map(max, row, row[1:] + [never], [never] + row[:-1])) for row in best]
        above = [edge] + wide + [edge]
        best = []
        for a in range(c):
            most = map(max, above[a], above[a + 1], above[a + 2])
            row = [value + trees[a] + tree for value, tree in zip(most, trees)]
            row[a] -= trees[a]
            best.append(row)
    print(max(map(max, best)))


main()
