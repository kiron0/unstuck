import sys


def main():
    n, *ends = map(int, sys.stdin.buffer.read().split())
    near = [[] for _ in range(n + 1)]
    for one, other in zip(ends[::2], ends[1::2]):
        near[one].append(other)
        near[other].append(one)

    front = [0] * (n + 1)
    order = [1]
    for house in order:
        for other in near[house]:
            if other != front[house]:
                front[other] = house
                order.append(other)

    hears = [False] * (n + 1)
    bells = 0
    for house in reversed(order):
        if hears[house]:
            continue
        place = front[house] or house
        bells += 1
        hears[place] = True
        for other in near[place]:
            hears[other] = True
    print(bells)


main()
