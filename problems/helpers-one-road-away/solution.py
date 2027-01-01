import sys

NO_LIMIT = 1000000


def main():
    n, m, *values = map(int, sys.stdin.read().split())
    sink = 2 * n + 1
    room = [{} for _ in range(sink + 1)]

    def link(start, end, limit):
        room[start][end] = limit
        room[end].setdefault(start, 0)

    for village in range(1, n + 1):
        link(0, village, values[village - 1])
        link(n + village, sink, values[n + village - 1])
        link(village, n + village, NO_LIMIT)
    for i in range(m):
        a, b = values[2 * n + 2 * i:2 * n + 2 * i + 2]
        link(a, n + b, NO_LIMIT)
        link(b, n + a, NO_LIMIT)

    filled = 0
    while True:
        origin = {0: 0}
        waiting = [0]
        for place in waiting:
            for following, left in room[place].items():
                if left and following not in origin:
                    origin[following] = place
                    waiting.append(following)
        if sink not in origin:
            break
        way = []
        place = sink
        while place:
            way.append((origin[place], place))
            place = origin[place]
        amount = min(room[start][end] for start, end in way)
        for start, end in way:
            room[start][end] -= amount
            room[end][start] += amount
        filled += amount
    print(filled)


main()
