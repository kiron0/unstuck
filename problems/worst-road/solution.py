import sys


def main():
    n, m, *ends = map(int, sys.stdin.buffer.read().split())
    roads = [[] for _ in range(n + 1)]
    for road in range(m):
        a, b = ends[2 * road], ends[2 * road + 1]
        roads[a].append((b, road))
        roads[b].append((a, road))

    visit = [0] * (n + 1)
    back = [0] * (n + 1)
    size = [1] * (n + 1)
    arrived = [-1] * (n + 1)
    path = [1]
    visits = visit[1] = back[1] = 1
    worst = 0

    while path:
        town = path[-1]
        if roads[town]:
            other, road = roads[town].pop()
            if road == arrived[town]:
                continue
            if visit[other]:
                back[town] = min(back[town], visit[other])
            else:
                arrived[other] = road
                visits += 1
                visit[other] = back[other] = visits
                path.append(other)
            continue
        path.pop()
        if path:
            parent = path[-1]
            size[parent] += size[town]
            back[parent] = min(back[parent], back[town])
            if back[town] > visit[parent]:
                worst = max(worst, size[town] * (n - size[town]))

    print(worst)


main()
