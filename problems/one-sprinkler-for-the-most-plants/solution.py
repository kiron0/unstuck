import sys


def main():
    _, r, *numbers = map(int, sys.stdin.read().split())
    plants = list(zip(numbers[::2], numbers[1::2]))
    most = 1
    for ax, ay in plants:
        near = []
        for x, y in plants:
            if (x - ax) ** 2 + (y - ay) ** 2 <= 4 * r * r:
                near.append((x - ax, y - ay))
        if len(near) <= most:
            continue
        for dx, dy in near:
            apart = dx * dx + dy * dy
            if apart == 0:
                continue
            room = 4 * r * r - apart
            count = 0
            for qx, qy in near:
                left = qx * (qx - dx) + qy * (qy - dy)
                right = dx * qy - dy * qx
                if left * abs(left) * apart <= right * abs(right) * room:
                    count += 1
            most = max(most, count)
    print(most)


main()
