import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    extra = [have - need for have, need in zip(data[1:n + 1], data[n + 1:2 * n + 1])]
    links = [[] for _ in range(n)]
    paths = data[2 * n + 1:]
    for a, b, length in zip(paths[::3], paths[1::3], paths[2::3]):
        links[a - 1].append((b - 1, length))
        links[b - 1].append((a - 1, length))

    above = [-1] * n
    lengths = [0] * n
    order = [0]
    for hut in order:
        for other, length in links[hut]:
            if other != above[hut]:
                above[other] = hut
                lengths[other] = length
                order.append(other)

    total = 0
    for hut in reversed(order[1:]):
        total += lengths[hut] * abs(extra[hut])
        extra[above[hut]] += extra[hut]
    print(total)


main()
