import sys


def main():
    _, k, *wishes = map(int, sys.stdin.read().split())
    mine = wishes[k - 1]
    front = sum(min(wish, mine) for wish in wishes[:k])
    back = sum(min(wish, mine - 1) for wish in wishes[k:])
    print(front + back)


main()
