import sys


def main():
    _, *data = map(int, sys.stdin.read().split())
    row = [(1, 0)]
    widest = 0
    while row:
        start = row[0][1]
        widest = max(widest, row[-1][1] - start + 1)
        following = []
        for picture, spot in row:
            spot = 2 * (spot - start)
            left = data[2 * picture - 2]
            right = data[2 * picture - 1]
            if left:
                following.append((left, spot))
            if right:
                following.append((right, spot + 1))
        row = following
    print(widest)


main()
