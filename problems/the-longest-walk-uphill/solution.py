import sys


def main():
    mod = 1000000007
    n, m, *numbers = map(int, sys.stdin.read().split())
    width = m + 2
    heights = [0] * (width * (n + 2))
    fields = []
    for row in range(n):
        start = (row + 1) * width + 1
        heights[start : start + m] = numbers[row * m : (row + 1) * m]
        fields.extend(range(start, start + m))
    fields.sort(key=heights.__getitem__, reverse=True)

    longest = [0] * len(heights)
    walks = [0] * len(heights)
    best = 0
    total = 0
    for field in fields:
        height = heights[field]
        rest = 0
        count = 1
        for following in (field - 1, field + 1, field - width, field + width):
            if heights[following] <= height:
                continue
            length = longest[following]
            if length > rest:
                rest = length
                count = walks[following]
            elif length == rest:
                count += walks[following]
        longest[field] = rest + 1
        walks[field] = count % mod
        if rest + 1 > best:
            best = rest + 1
            total = 0
        if rest + 1 == best:
            total += count
    print(best, total % mod)


main()
