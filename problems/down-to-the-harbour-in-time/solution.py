from collections import deque


def main():
    n, m, people, limit = map(int, input().split())
    size = n * (limit + 1)
    links = [[] for _ in range(size)]
    target = []
    free = []

    def connect(a, b, room):
        links[a].append(len(target))
        target.append(b)
        free.append(room)
        links[b].append(len(target))
        target.append(a)
        free.append(0)

    for hour in range(limit):
        for place in range(n):
            connect(hour * n + place, (hour + 1) * n + place, people)
    for _ in range(m):
        a, b, per_hour, hours = map(int, input().split())
        for hour in range(limit - hours + 1):
            connect(hour * n + a - 1, (hour + hours) * n + b - 1, per_hour)

    safe = 0
    sink = size - 1
    while safe < people:
        came = [-1] * size
        came[0] = -2
        waiting = deque([0])
        while waiting and came[sink] == -1:
            point = waiting.popleft()
            for link in links[point]:
                if free[link] and came[target[link]] == -1:
                    came[target[link]] = link
                    waiting.append(target[link])
        if came[sink] == -1:
            break
        way = []
        point = sink
        while point != 0:
            way.append(came[point])
            point = target[came[point] ^ 1]
        moved = min(people - safe, min(free[link] for link in way))
        for link in way:
            free[link] -= moved
            free[link ^ 1] += moved
        safe += moved
    print(safe)


main()
