import sys


def side(x1, y1, x2, y2, x, y):
    turn = (x2 - x1) * (y - y1) - (y2 - y1) * (x - x1)
    return (turn > 0) - (turn < 0)


def main():
    n, *flat = map(int, sys.stdin.read().split())
    cables = []
    for i in range(n):
        x1, y1, x2, y2 = flat[4 * i : 4 * i + 4]
        cables.append((x1, y1, x2, y2, min(x1, x2), max(x1, x2), min(y1, y2), max(y1, y2)))

    pairs = 0
    for i, (x1, y1, x2, y2, left, right, low, high) in enumerate(cables):
        for x3, y3, x4, y4, left2, right2, low2, high2 in cables[:i]:
            if left2 > right or left > right2 or low2 > high or low > high2:
                continue
            if side(x1, y1, x2, y2, x3, y3) * side(x1, y1, x2, y2, x4, y4) > 0:
                continue
            if side(x3, y3, x4, y4, x1, y1) * side(x3, y3, x4, y4, x2, y2) > 0:
                continue
            pairs += 1

    print(pairs)


main()
