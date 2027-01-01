import sys
from math import gcd


def better_group(n, friends, pairs, people):
    wall = 1 << 60
    sink = n + len(friends) + 1
    room = [{} for _ in range(sink + 1)]

    def link(a, b, amount):
        room[a][b] = amount
        room[b].setdefault(a, 0)

    for person in range(1, n + 1):
        link(person, sink, pairs)
    for i, (a, b) in enumerate(friends, n + 1):
        link(0, i, people)
        link(i, a, wall)
        link(i, b, wall)

    while True:
        level = [-1] * (sink + 1)
        level[0] = 0
        reached = [0]
        for point in reached:
            for other, amount in room[point].items():
                if amount and level[other] < 0:
                    level[other] = level[point] + 1
                    reached.append(other)
        if level[sink] < 0:
            return [person for person in range(1, n + 1) if level[person] >= 0]
        ways = [list(links) for links in room]
        path = [0]
        while path:
            point = path[-1]
            if point == sink:
                sent = min(room[a][b] for a, b in zip(path, path[1:]))
                for a, b in zip(path, path[1:]):
                    room[a][b] -= sent
                    room[b][a] += sent
                path = [0]
                continue
            while ways[point]:
                other = ways[point][-1]
                if room[point][other] and level[other] == level[point] + 1:
                    path.append(other)
                    break
                ways[point].pop()
            else:
                path.pop()
                if path:
                    ways[path[-1]].pop()


def main():
    n, m, *numbers = map(int, sys.stdin.read().split())
    friends = list(zip(numbers[::2], numbers[1::2]))
    pairs, people = m, n
    while m:
        group = set(better_group(n, friends, pairs, people))
        if not group:
            break
        pairs = sum(a in group and b in group for a, b in friends)
        people = len(group)
    shared = gcd(pairs, people)
    print(pairs // shared, people // shared)


main()
