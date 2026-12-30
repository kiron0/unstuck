import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[:2]
    near = [[] for _ in range(n + 1)]
    for i in range(2, 2 * n, 2):
        near[data[i]].append(data[i + 1])
        near[data[i + 1]].append(data[i])

    above = [0] * (n + 1)
    depth = [0] * (n + 1)
    order = [1]
    for hut in order:
        for other in near[hut]:
            if other != above[hut]:
                above[other] = hut
                depth[other] = depth[hut] + 1
                order.append(other)

    size = [1] * (n + 1)
    for hut in reversed(order):
        size[above[hut]] += size[hut]
    top = list(range(n + 1))
    for hut in order:
        below = [other for other in near[hut] if other != above[hut]]
        if below:
            top[max(below, key=size.__getitem__)] = top[hut]

    groups = [0] * (n + 1)
    for i in range(2 * n, 2 * n + 2 * m, 2):
        a, b = data[i], data[i + 1]
        groups[a] += 1
        groups[b] += 1
        while top[a] != top[b]:
            if depth[top[a]] < depth[top[b]]:
                a, b = b, a
            a = above[top[a]]
        turn = a if depth[a] < depth[b] else b
        groups[turn] -= 1
        groups[above[turn]] -= 1
    for hut in reversed(order):
        groups[above[hut]] += groups[hut]
    print(*groups[1:])


main()
