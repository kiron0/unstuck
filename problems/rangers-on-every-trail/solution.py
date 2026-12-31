import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    ways = [[] for _ in range(n + 2)]
    goal = []
    room = []

    def join(a, b, size):
        ways[a].append(len(goal))
        ways[b].append(len(goal) + 1)
        goal.extend((b, a))
        room.extend((size, 0))

    def send(start, end):
        total = 0
        while True:
            came = [-1] * (n + 2)
            came[start] = -2
            waiting = [start]
            for place in waiting:
                for way in ways[place]:
                    if room[way] and came[goal[way]] == -1:
                        came[goal[way]] = way
                        waiting.append(goal[way])
                if came[end] != -1:
                    break
            if came[end] == -1:
                return total
            path = []
            place = end
            while place != start:
                path.append(came[place])
                place = goal[came[place] ^ 1]
            size = min(room[way] for way in path)
            for way in path:
                room[way] -= size
                room[way ^ 1] += size
            total += size

    extra = [0] * (n + 1)
    for i in range(2, 2 + 4 * m, 4):
        a, b, least, most = data[i : i + 4]
        join(a, b, most - least)
        extra[a] -= least
        extra[b] += least
    for place in range(1, n + 1):
        if extra[place] > 0:
            join(0, place, extra[place])
        elif extra[place] < 0:
            join(place, n + 1, -extra[place])
    back = len(goal)
    join(n, 1, 10**9)
    if send(0, n + 1) < sum(amount for amount in extra if amount > 0):
        print(-1)
        return
    rangers = room[back + 1]
    room[back] = room[back + 1] = 0
    print(rangers - send(n, 1))


main()
