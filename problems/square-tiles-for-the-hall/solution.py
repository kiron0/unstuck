import sys


def main():
    h, w = sorted(map(int, sys.stdin.read().split()))
    h, w = w, h
    heights = [0] * w
    best = h * w

    def lay(tiles):
        nonlocal best
        low = min(heights)
        if low == h:
            best = tiles
            return
        if tiles + 1 >= best:
            return
        start = heights.index(low)
        end = start
        while end < w and heights[end] == low:
            end += 1
        for size in range(min(end - start, h - low), 0, -1):
            heights[start:start + size] = [low + size] * size
            lay(tiles + 1)
            heights[start:start + size] = [low] * size
            if tiles + 1 >= best:
                return

    lay(0)
    print(best)


main()
