import sys


def main():
    n, q, *numbers = map(int, sys.stdin.buffer.read().split())
    points = list(zip(numbers[::2], numbers[1::2]))
    corners = points[:n]
    sides = list(zip(corners, corners[1:] + corners[:1]))

    def place(x, y):
        inside = False
        for (x1, y1), (x2, y2) in sides:
            above = y1 > y
            if above != (y2 > y):
                turn = (x2 - x1) * (y - y1) - (y2 - y1) * (x - x1)
                if turn == 0:
                    return "Coast"
                if (turn > 0) != above:
                    inside = not inside
            elif y1 == y and (x1 == x or y2 == y and (x1 < x) != (x2 < x)):
                return "Coast"
        return "Land" if inside else "Water"

    print("\n".join(place(x, y) for x, y in points[n:]))


main()
