import sys


def main():
    n, *values = map(int, sys.stdin.read().split())
    near = [[] for _ in range(n + 1)]
    for a, b in zip(values[::2], values[1::2]):
        near[a].append(b)
        near[b].append(a)

    def search_from(start):
        distances = [-1] * (n + 1)
        distances[start] = 0
        waiting = [start]
        for hut in waiting:
            for following in near[hut]:
                if distances[following] < 0:
                    distances[following] = distances[hut] + 1
                    waiting.append(following)
        return distances, waiting[-1]

    _, end = search_from(1)
    first, end = search_from(end)
    second, _ = search_from(end)
    print(*map(max, first[1:], second[1:]))


main()
