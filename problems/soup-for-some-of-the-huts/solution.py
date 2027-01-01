import sys


def main():
    n, k, *numbers = map(int, sys.stdin.buffer.read().split())
    guests = numbers[:k]
    near = [[] for _ in range(n + 1)]
    for a, b, length in zip(numbers[k::3], numbers[k + 1::3], numbers[k + 2::3]):
        near[a].append((b, length))
        near[b].append((a, length))

    depth = [-1] * (n + 1)
    above = [0] * (n + 1)
    depth[1] = 0
    order = [1]
    for hut in order:
        for other, length in near[hut]:
            if depth[other] < 0:
                depth[other] = depth[hut] + length
                above[other] = hut
                order.append(other)

    visited = [False] * (n + 1)
    visited[1] = True
    needed = 0
    for hut in guests:
        while not visited[hut]:
            visited[hut] = True
            needed += depth[hut] - depth[above[hut]]
            hut = above[hut]
    print(2 * needed - max(depth[hut] for hut in guests))


main()
