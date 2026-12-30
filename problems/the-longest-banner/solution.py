import sys


def area(a, b, c):
    return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])


def apart(a, b):
    return (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2


def half(points):
    line = []
    for point in points:
        while len(line) > 1 and area(line[-2], line[-1], point) <= 0:
            line.pop()
        line.append(point)
    return line[:-1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    poles = sorted(zip(data[1::2], data[2::2]))
    hull = half(poles) + half(reversed(poles))
    corners = len(hull)
    far = 1
    best = 0
    for i, one in enumerate(hull):
        other = hull[(i + 1) % corners]
        while area(one, other, hull[(far + 1) % corners]) > area(one, other, hull[far]):
            far = (far + 1) % corners
        best = max(best, apart(one, hull[far]), apart(other, hull[far]))
    print(best)


main()
