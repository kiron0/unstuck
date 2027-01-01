import sys


def main():
    length, n, *inside = map(int, sys.stdin.read().split())
    marks = [0, *inside, length]
    size = n + 2
    cost = [[0] * size for _ in range(size)]
    best = [[0] * size for _ in range(size)]
    for to in range(2, size):
        for start in range(to - 2, -1, -1):
            row = cost[start]
            first = best[start][to - 1] or start + 1
            last = best[start + 1][to] or to - 1
            low = -1
            place = first
            for cut in range(first, last + 1):
                value = row[cut] + cost[cut][to]
                if low < 0 or value < low:
                    low = value
                    place = cut
            row[to] = low + marks[to] - marks[start]
            best[start][to] = place
    print(cost[0][size - 1])


main()
