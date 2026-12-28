import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    behind = [0] + data[1 : n + 1]
    paths = [[] for _ in range(n + 1)]
    for i in range(n + 1, len(data), 3):
        a, b, c = data[i : i + 3]
        paths[a].append((b, c))
        paths[b].append((a, c))

    before = [0] * (n + 1)
    length = [0] * (n + 1)
    order = [1]
    for place in order:
        for other, c in paths[place]:
            if other != before[place]:
                before[other] = place
                length[other] = c
                order.append(other)

    total = [0] * (n + 1)
    for place in reversed(order[1:]):
        behind[before[place]] += behind[place]
        total[1] += behind[place] * length[place]
    for place in order[1:]:
        total[place] = total[before[place]] + (behind[1] - 2 * behind[place]) * length[place]

    shortest = min(total[1:])
    print(total.index(shortest, 1), shortest)


main()
