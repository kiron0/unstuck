import sys


def main():
    n, _, *ends = map(int, sys.stdin.read().split())
    links = [[] for _ in range(n + 1)]
    for road, (a, b) in enumerate(zip(ends[::2], ends[1::2])):
        links[a].append((b, road))
        links[b].append((a, road))

    arrival = [-1] * (n + 1)
    above = [0] * (n + 1)
    by = [-1] * (n + 1)
    order = [1]
    arrival[1] = 0
    walks = [iter(links[1])]
    path = [1]
    while walks:
        for following, road in walks[-1]:
            if arrival[following] < 0:
                arrival[following] = len(order)
                above[following] = path[-1]
                by[following] = road
                order.append(following)
                path.append(following)
                walks.append(iter(links[following]))
                break
        else:
            walks.pop()
            path.pop()

    lowest = [0] * (n + 1)
    deepest = [0] * (n + 1)
    weak = 0
    longest = 0
    for village in reversed(order[1:]):
        reach = arrival[village]
        for following, road in links[village]:
            if road == by[village]:
                continue
            reach = min(reach, lowest[following] if by[following] == road else arrival[following])
        lowest[village] = reach
        length = 1 if reach == arrival[village] else 0
        upper = above[village]
        way = deepest[village] + length
        weak += length
        longest = max(longest, deepest[upper] + way)
        deepest[upper] = max(deepest[upper], way)
    print(weak, weak - longest)


main()
