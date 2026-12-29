import sys
from operator import add


def main():
    n, k, *rows = sys.stdin.read().split()
    size = 1 << int(k)
    recipes = [int(row, 2) for row in rows]

    inside = [0] * size
    for recipe in recipes:
        inside[recipe] += 1
    idle = inside[0]

    bit = 1
    while bit < size:
        for start in range(bit):
            without = inside[start :: 2 * bit]
            inside[start + bit :: 2 * bit] = map(add, inside[start + bit :: 2 * bit], without)
        bit *= 2

    pairs = sum(inside[size - 1 - recipe] for recipe in recipes)
    print((pairs - idle) // 2)


main()
