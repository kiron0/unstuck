from collections import deque


def main():
    n, m = map(int, input().split())
    limits = list(map(int, input().split()))
    target = []
    room = []
    leaving = [[] for _ in range(2 * n + 1)]

    def connect(start, end, limit):
        leaving[start].append(len(target))
        target.append(end)
        room.append(limit)
        leaving[end].append(len(target))
        target.append(start)
        room.append(0)

    for place, limit in enumerate(limits, 2):
        connect(place, place + n, limit)
    for _ in range(m):
        a, b = map(int, input().split())
        connect(a + n, b, float("inf"))
        connect(b + n, a, float("inf"))

    visitors = 0
    while True:
        used = [-1] * (2 * n + 1)
        doors = deque([1 + n])
        while doors and used[n] < 0:
            for edge in leaving[doors.popleft()]:
                door = target[edge]
                if room[edge] and used[door] < 0 and door != 1 + n:
                    used[door] = edge
                    doors.append(door)
        if used[n] < 0:
            break

        way = []
        door = n
        while door != 1 + n:
            way.append(used[door])
            door = target[used[door] ^ 1]
        push = min(room[edge] for edge in way)
        for edge in way:
            room[edge] -= push
            room[edge ^ 1] += push
        visitors += push

    print(visitors)


main()
