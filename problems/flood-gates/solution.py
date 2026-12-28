import sys


def main():
    n, m, *canals = map(int, sys.stdin.read().split())
    target = []
    room = []
    leaving = [[] for _ in range(n + 1)]
    for i in range(m):
        start, end, price = canals[3 * i : 3 * i + 3]
        leaving[start].append(len(target))
        leaving[end].append(len(target) + 1)
        target += [end, start]
        room += [price, 0]

    total = 0
    while True:
        used = [-1] * (n + 1)
        queue = [1]
        for place in queue:
            for edge in leaving[place]:
                after = target[edge]
                if room[edge] and used[after] < 0 and after != 1:
                    used[after] = edge
                    queue.append(after)
            if used[n] >= 0:
                break
        if used[n] < 0:
            break

        way = []
        place = n
        while place != 1:
            way.append(used[place])
            place = target[used[place] ^ 1]
        push = min(room[edge] for edge in way)
        for edge in way:
            room[edge] -= push
            room[edge ^ 1] += push
        total += push

    print(total)


main()
