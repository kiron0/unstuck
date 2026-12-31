import sys


def main():
    n, *lengths = map(int, sys.stdin.buffer.read().split())
    starts = []
    for day in range(n):
        if not starts or lengths[day] < lengths[starts[-1]]:
            starts.append(day)

    best = 0
    for day in range(n - 1, 0, -1):
        while starts and lengths[starts[-1]] <= lengths[day]:
            best = max(best, day - starts.pop())
    print(best)


main()
