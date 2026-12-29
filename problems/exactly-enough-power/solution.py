import sys
from itertools import accumulate
from operator import add


def main():
    lines = sys.stdin.read().strip().split("\n")
    rows, cols, k = map(int, lines[0].split())
    city = [list(map(int, line.split())) for line in lines[1:]]
    if rows > cols:
        city = [list(column) for column in zip(*city)]
    rectangles = 0
    for top in range(len(city)):
        sums = [0] * len(city[0])
        for row in city[top:]:
            sums = list(map(add, sums, row))
            seen = {0: 1}
            for total in accumulate(sums):
                if total - k in seen:
                    rectangles += seen[total - k]
                seen[total] = seen.get(total, 0) + 1
    print(rectangles)


main()
