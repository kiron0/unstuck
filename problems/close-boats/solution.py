import sys


def main():
    n, *flat = map(int, sys.stdin.buffer.read().split())
    boats = sorted(zip(flat[::2], flat[1::2]))

    def nearest(start, end):
        if end - start < 2:
            return float("inf")
        middle = (start + end) // 2
        border = boats[middle][0]
        best = min(nearest(start, middle), nearest(middle, end))

        strip = [(y, x) for x, y in boats[start:end] if (x - border) ** 2 < best]
        strip.sort()
        for i, (y, x) in enumerate(strip):
            for j in range(i + 1, len(strip)):
                y2, x2 = strip[j]
                gap = (y2 - y) ** 2
                if gap >= best:
                    break
                best = min(best, gap + (x2 - x) ** 2)
        return best

    print(nearest(0, n))


main()
