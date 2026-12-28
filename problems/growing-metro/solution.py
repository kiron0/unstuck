import sys


def main():
    n, m, *data = map(int, sys.stdin.buffer.read().split())
    opening = [0] * (n + 1)
    for i in range(n):
        opening[data[i]] = i

    NONE = 10**15
    time = [[NONE] * n for _ in range(n)]
    for i in range(n):
        time[i][i] = 0
    for i in range(n, n + 3 * m, 3):
        a, b, t = opening[data[i]], opening[data[i + 1]], data[i + 2]
        if t < time[a][b]:
            time[a][b] = time[b][a] = t

    answers = []
    for stop in range(n):
        onward = time[stop]
        for a in range(n):
            there = time[a][stop]
            if there < NONE and a != stop:
                time[a] = [old if old < there + rest else there + rest for old, rest in zip(time[a], onward)]
        slowest = max(max(row[: stop + 1]) for row in time[: stop + 1])
        answers.append(-1 if slowest == NONE else slowest)

    print(*answers)


main()
