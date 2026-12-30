import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    near = [[] for _ in range(n + 1)]
    for a, b in zip(data[2::2], data[3::2]):
        near[a].append(b)
        near[b].append(a)
    shortest = n + 1
    for start in range(1, n + 1):
        steps = [-1] * (n + 1)
        origin = [0] * (n + 1)
        steps[start] = 0
        waiting = [start]
        for now in waiting:
            here = steps[now]
            if 2 * here >= shortest:
                break
            for other in near[now]:
                if steps[other] < 0:
                    steps[other] = here + 1
                    origin[other] = now
                    waiting.append(other)
                elif other != origin[now] and here + steps[other] + 1 < shortest:
                    shortest = here + steps[other] + 1
    print(-1 if shortest > n else shortest)


main()
