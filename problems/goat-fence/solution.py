import sys


def main():
    _, *data = map(int, sys.stdin.buffer.read().split())
    posts = sorted(zip(data[::2], data[1::2]))

    def walk(order):
        side = []
        for x, y in order:
            while len(side) > 1:
                (ax, ay), (bx, by) = side[-2], side[-1]
                if (bx - ax) * (y - ay) - (by - ay) * (x - ax) >= 0:
                    break
                side.pop()
            side.append((x, y))
        return side

    rope = walk(posts) + walk(reversed(posts))
    area = sum(ax * by - bx * ay for (ax, ay), (bx, by) in zip(rope, rope[1:] + rope[:1]))
    print(area, len(set(rope)))


main()
