import sys


def turn(a, b, c):
    return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])


def place(corners, skater):
    centre = corners[0]
    first = turn(centre, corners[1], skater)
    last = turn(centre, corners[-1], skater)
    if first < 0 or last > 0:
        return "land"
    low = 1
    high = len(corners) - 1
    while high - low > 1:
        middle = (low + high) // 2
        if turn(centre, corners[middle], skater) >= 0:
            low = middle
        else:
            high = middle
    side = turn(corners[low], corners[low + 1], skater)
    if side < 0:
        return "land"
    return "ice" if side and first and last else "shore"


def main():
    n, _, *numbers = map(int, sys.stdin.read().split())
    points = list(zip(numbers[::2], numbers[1::2]))
    corners = points[:n]
    print("\n".join(place(corners, skater) for skater in points[n:]))


main()
