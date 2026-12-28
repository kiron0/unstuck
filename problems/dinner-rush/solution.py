import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[0], data[1]
    times = data[2 : 2 + n]

    after = [[] for _ in range(n)]
    waiting = [0] * n
    for i in range(2 + n, 2 + n + 2 * m, 2):
        after[data[i] - 1].append(data[i + 1] - 1)
        waiting[data[i + 1] - 1] += 1

    start = [0] * n
    free = [job for job in range(n) if waiting[job] == 0]
    ready = 0
    for job in free:
        end = start[job] + times[job]
        ready = max(ready, end)
        for later in after[job]:
            start[later] = max(start[later], end)
            waiting[later] -= 1
            if waiting[later] == 0:
                free.append(later)

    print(ready if len(free) == n else -1)


main()
