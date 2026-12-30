import sys


def main():
    n, first, k, *links = map(int, sys.stdin.read().split())
    behind_of = [first] + links

    ahead = before = 0
    for _ in range(k):
        ahead = behind_of[ahead]
    while behind_of[ahead]:
        ahead = behind_of[ahead]
        before = behind_of[before]

    out = behind_of[before]
    behind_of[before] = behind_of[out]

    rest = []
    dancer = behind_of[0]
    while dancer:
        rest.append(dancer)
        dancer = behind_of[dancer]
    print(out)
    print(*rest)


main()
