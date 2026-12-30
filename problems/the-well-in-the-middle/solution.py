import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    near = [[] for _ in range(n + 1)]
    for a, b in zip(data[1::2], data[2::2]):
        near[a].append(b)
        near[b].append(a)

    ways = [len(huts) for huts in near]
    layer = [hut for hut in range(1, n + 1) if ways[hut] < 2]
    left = n
    rounds = 0
    while left > 2:
        left -= len(layer)
        inner = []
        for hut in layer:
            for other in near[hut]:
                ways[other] -= 1
                if ways[other] == 1:
                    inner.append(other)
        layer = inner
        rounds += 1

    print(rounds + len(layer) - 1)
    print(*sorted(layer))


main()
