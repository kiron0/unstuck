import sys


def main():
    n, _, *numbers = map(int, sys.stdin.buffer.read().split())
    links = [[[] for _ in range(n)] for _ in range(2)]
    for a, b, kind in zip(numbers[::3], numbers[1::3], numbers[2::3]):
        links[kind][a - 1].append(b - 1)

    rides = [[-1] * n for _ in range(2)]
    rides[0][0] = rides[1][0] = 0
    queue = [(0, 0), (0, 1)]
    for stop, last in queue:
        kind = 1 - last
        count = rides[last][stop] + 1
        for following in links[kind][stop]:
            if rides[kind][following] < 0:
                rides[kind][following] = count
                queue.append((following, kind))

    print(*(max(bus, ferry) if min(bus, ferry) < 0 else min(bus, ferry) for bus, ferry in zip(*rides)))


main()
