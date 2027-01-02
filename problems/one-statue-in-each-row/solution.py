def main():
    h, w, n = map(int, input().split())
    goal = h + w + 2 * n + 1
    links = [set() for _ in range(goal + 1)]
    links[0] = set(range(1, h + 1))
    for column in range(1, w + 1):
        links[h + column].add(goal)
    for i in range(1, n + 1):
        a, b, c, d = map(int, input().split())
        entry = h + w + i
        links[entry].add(entry + n)
        for row in range(a, c + 1):
            links[row].add(entry)
        links[entry + n].update(range(h + b, h + d + 1))

    statues = 0
    while True:
        before = {0: 0}
        waiting = [0]
        for point in waiting:
            for other in links[point]:
                if other not in before:
                    before[other] = point
                    waiting.append(other)
        if goal not in before:
            break
        point = goal
        while point:
            previous = before[point]
            links[previous].remove(point)
            links[point].add(previous)
            point = previous
        statues += 1
    print(statues)


main()
