import sys


def main():
    rows, cols, *heights = map(int, sys.stdin.buffer.read().split())
    size = rows * cols
    width = cols + 1
    wall = -(10**9)
    field = []
    for row in range(rows):
        field += heights[row * cols : (row + 1) * cols]
        field.append(wall)
    field += [wall] * width
    goal = (rows - 1) * width + cols - 1

    def search(limit):
        steps = [-1] * len(field)
        steps[0] = 0
        wave = [0]
        count = 0
        while wave:
            count += 1
            following = []
            for place in wave:
                height = field[place]
                for next in (place + 1, place - 1, place + width, place - width):
                    if steps[next] < 0 and -limit <= field[next] - height <= limit:
                        steps[next] = count
                        following.append(next)
            wave = following
        return steps[goal]

    low, high = 0, max(heights) - min(heights)
    while low < high:
        middle = (low + high) // 2
        if search(middle) >= 0:
            high = middle
        else:
            low = middle + 1
    print(low, search(low))


main()
