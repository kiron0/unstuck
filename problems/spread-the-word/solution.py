import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[0], data[1]
    cost = data[2 : n + 2]
    tells = [[] for _ in range(n)]
    hears_from = [[] for _ in range(n)]
    for i in range(n + 2, n + 2 + 2 * m, 2):
        a, b = data[i] - 1, data[i + 1] - 1
        tells[a].append(b)
        hears_from[b].append(a)

    order = []
    seen = [False] * n
    for first in range(n):
        if seen[first]:
            continue
        seen[first] = True
        path = [first]
        while path:
            person = path[-1]
            if tells[person]:
                other = tells[person].pop()
                if not seen[other]:
                    seen[other] = True
                    path.append(other)
            else:
                order.append(path.pop())

    group = [-1] * n
    total = 0
    for first in reversed(order):
        if group[first] >= 0:
            continue
        group[first] = first
        members = [first]
        hears = False
        for person in members:
            for other in hears_from[person]:
                if group[other] < 0:
                    group[other] = first
                    members.append(other)
                elif group[other] != first:
                    hears = True
        if not hears:
            total += min(cost[person] for person in members)

    print(total)


main()
