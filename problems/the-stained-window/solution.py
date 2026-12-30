import sys


def main():
    size, *rows = sys.stdin.read().split("\n")
    r, c = map(int, size.split())
    signs = "".join(rows[:r])
    group = list(range(2 * r * c))
    area = []
    for sign in signs:
        area += (2, 0) if sign == "." else (1, 1)
    pieces = len(signs) * 2 - signs.count(".")

    def find(half):
        while group[half] != half:
            group[half] = half = group[group[half]]
        return half

    def join(one, other):
        nonlocal pieces
        one, other = find(one), find(other)
        if one == other:
            return
        if area[one] < area[other]:
            one, other = other, one
        group[other] = one
        area[one] += area[other]
        pieces -= 1

    for i, sign in enumerate(signs):
        if (i + 1) % c:
            join(2 * i + (sign == "/"), 2 * i + 2 + (signs[i + 1] == "\\"))
        if i + c < r * c:
            join(2 * i + (sign != "."), 2 * (i + c))

    print(pieces, max(area))


main()
