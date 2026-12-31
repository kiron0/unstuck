import sys


def covered(x1, y1, x2, y2, x3, y3, x4, y4):
    width = max(0, min(x2, x4) - max(x1, x3))
    height = max(0, min(y2, y4) - max(y1, y3))
    return (x2 - x1) * (y2 - y1) + (x4 - x3) * (y4 - y3) - width * height


def main():
    _, *rooms = sys.stdin.read().strip().split("\n")
    print("\n".join(str(covered(*map(int, room.split()))) for room in rooms))


main()
