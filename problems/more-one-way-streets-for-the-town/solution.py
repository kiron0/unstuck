import sys


def main():
    n, m, *values = map(int, sys.stdin.read().split())
    streets = list(zip(values[::2], values[1::2]))
    ahead = [[] for _ in range(n + 1)]
    back = [[] for _ in range(n + 1)]
    for a, b in streets:
        ahead[a].append(b)
        back[b].append(a)

    seen = [False] * (n + 1)
    order = []
    for start in range(1, n + 1):
        if seen[start]:
            continue
        seen[start] = True
        way = [(start, iter(ahead[start]))]
        while way:
            place, targets = way[-1]
            for target in targets:
                if not seen[target]:
                    seen[target] = True
                    way.append((target, iter(ahead[target])))
                    break
            else:
                order.append(place)
                way.pop()

    group = [-1] * (n + 1)
    groups = 0
    for start in reversed(order):
        if group[start] >= 0:
            continue
        group[start] = groups
        way = [start]
        while way:
            for source in back[way.pop()]:
                if group[source] < 0:
                    group[source] = groups
                    way.append(source)
        groups += 1

    if groups == 1:
        print(0)
        return
    way_in = {group[b] for a, b in streets if group[a] != group[b]}
    way_out = {group[a] for a, b in streets if group[a] != group[b]}
    print(groups - min(len(way_in), len(way_out)))


main()
