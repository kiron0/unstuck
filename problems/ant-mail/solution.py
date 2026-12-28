import sys
from operator import add, mul


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, k = data[0], data[1]
    tunnels = [[] for _ in range(n)]
    for i in range(2, 2 * n, 2):
        a, b = data[i] - 1, data[i + 1] - 1
        tunnels[a].append(b)
        tunnels[b].append(a)

    above = [-1] * n
    order = [0]
    for room in order:
        for other in tunnels[room]:
            if other != above[room]:
                above[other] = room
                order.append(other)

    reach = [[1] + [0] * k for _ in range(n)]
    pairs = 0
    for room in reversed(order[1:]):
        below = reach[room]
        upper = reach[above[room]]
        pairs += sum(map(mul, below, reversed(upper[:k])))
        upper[1:] = map(add, upper[1:], below)
        reach[room] = None

    print(pairs)


main()
