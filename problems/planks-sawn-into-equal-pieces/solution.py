from math import gcd


def main():
    input()
    planks = set(map(int, input().split()))
    top = max(planks)
    plank_or_zero = [i if i in planks else 0 for i in range(top + 1)]
    print(sum(gcd(*plank_or_zero[piece::piece]) == piece for piece in range(1, top + 1)))


main()
