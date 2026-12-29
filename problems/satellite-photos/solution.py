import sys


def main():
    n, *numbers = map(int, sys.stdin.buffer.read().split())
    photos = list(zip(*[iter(numbers)] * 4))
    heights = sorted({height for _, y1, _, y2 in photos for height in (y1, y2)})
    place = {height: i for i, height in enumerate(heights)}
    events = []
    for x1, y1, x2, y2 in photos:
        events.append((x1, place[y1], place[y2], 1))
        events.append((x2, place[y1], place[y2], -1))
    events.sort()

    size = 1
    while size < len(heights):
        size *= 2
    length = [0] * (2 * size)
    for i in range(len(heights) - 1):
        length[size + i] = heights[i + 1] - heights[i]
    for node in range(size - 1, 0, -1):
        length[node] = length[2 * node] + length[2 * node + 1]
    count = [0] * (4 * size)
    covered = [0] * (4 * size)

    def update(node, change):
        count[node] += change
        covered[node] = length[node] if count[node] else covered[2 * node] + covered[2 * node + 1]

    area = before = 0
    for x, start, end, change in events:
        area += covered[1] * (x - before)
        before = x
        left, right = start + size, end + size
        while left < right:
            if left & 1:
                update(left, change)
                left += 1
            if right & 1:
                right -= 1
                update(right, change)
            left >>= 1
            right >>= 1
        for leaf in (start + size, end + size - 1):
            while leaf > 1:
                leaf >>= 1
                update(leaf, 0)

    print(area)


main()
