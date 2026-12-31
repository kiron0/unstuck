import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    paths = [[] for _ in range(n + 1)]
    for i in range(1, 2 * n - 1, 2):
        paths[data[i]].append(data[i + 1])
        paths[data[i + 1]].append(data[i])

    number = [-1] * (n + 1)
    before = []
    waiting = [(1, -1)]
    while waiting:
        place, above = waiting.pop()
        here = number[place] = len(before)
        before.append(above)
        for goal in paths[place]:
            if number[goal] < 0:
                waiting.append((goal, here))

    table = [before]
    width = 1
    while 2 * width <= n:
        table.append(list(map(min, table[-1], table[-1][width:])))
        width *= 2

    def meet(a, b):
        level = (b - a).bit_length() - 1
        row = table[level]
        return min(row[a + 1], row[b + 1 - (1 << level)])

    at = 2 * n
    for _ in range(data[2 * n - 1]):
        k = data[at]
        bears = {number[place] for place in data[at + 1 : at + 1 + k]}
        at += k + 1
        if any(before[bear] in bears for bear in bears):
            print(-1)
            continue
        places = sorted(bears)
        places = sorted(bears.union(map(meet, places, places[1:])))
        ways = dict.fromkeys(places, 0)
        nets = 0
        for i in range(len(places) - 1, -1, -1):
            place = places[i]
            count = ways[place]
            if place in bears:
                nets += count
                count = 1
            elif count > 1:
                nets += 1
            if i and count == 1:
                ways[meet(places[i - 1], place)] += 1
        print(nets)


main()
