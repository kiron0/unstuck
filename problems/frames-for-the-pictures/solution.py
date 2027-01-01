import sys
from bisect import bisect_left, insort


def main():
    n, _, *numbers = map(int, sys.stdin.buffer.read().split())
    sizes = list(zip(numbers[::2], numbers[1::2]))
    pictures = sorted(sizes[:n], reverse=True)
    frames = sorted(sizes[n:])
    heights = []
    framed = 0
    for width, height in pictures:
        while frames and frames[-1][0] >= width:
            insort(heights, frames.pop()[1])
        place = bisect_left(heights, height)
        if place < len(heights):
            heights.pop(place)
            framed += 1
    print(framed)


main()
