import sys


def main():
    n, *places = map(int, sys.stdin.buffer.read().split())
    bakers = sorted(zip(places[::3], places[1::3], places[2::3]))
    tree = [n + 1] * (n + 1)
    unbeaten = 0
    for _, second, third in bakers:
        place = second - 1
        while place > 0 and tree[place] > third:
            place &= place - 1
        if place == 0:
            unbeaten += 1
        place = second
        while place <= n:
            if tree[place] > third:
                tree[place] = third
            place += place & -place
    print(unbeaten)


main()
