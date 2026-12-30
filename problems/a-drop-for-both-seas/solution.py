import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[:2]
    wide = m + 2
    heights = [-1] * wide
    for i in range(n):
        heights += [-1] + data[2 + i * m : 2 + i * m + m] + [-1]
    heights += [-1] * wide

    def climb(waiting):
        marks = [False] * len(heights)
        for field in waiting:
            marks[field] = True
        for field in waiting:
            height = heights[field]
            for other in (field - wide, field + wide, field - 1, field + 1):
                if heights[other] >= height and not marks[other]:
                    marks[other] = True
                    waiting.append(other)
        return set(waiting)

    top = [wide + j for j in range(1, m + 1)]
    left = [i * wide + 1 for i in range(1, n + 1)]
    bottom = [n * wide + j for j in range(1, m + 1)]
    right = [i * wide + m for i in range(1, n + 1)]
    both = climb(top + left) & climb(bottom + right)
    print(len(both), min(heights[field] for field in both))


main()
