import sys


def main():
    n, *ends = map(int, sys.stdin.buffer.read().split())
    pieces = [[] for _ in range(n + 1)]
    for one, other in zip(ends[::2], ends[1::2]):
        pieces[one].append(other)
        pieces[other].append(one)

    below = [0] * (n + 1)
    order = [1]
    for point in order:
        for next in pieces[point]:
            if next != below[point]:
                below[next] = point
                order.append(next)

    value = [0] * (n + 1)
    for point in reversed(order[1:]):
        value[below[point]] ^= value[point] + 1

    goal = [-1] * (n + 1)
    goal[1] = 0
    wins = 0
    for point in order[1:]:
        before = below[point]
        if goal[before] >= 0:
            needed = goal[before] ^ value[before] ^ (value[point] + 1)
            wins += needed == 0
            goal[point] = needed - 1
    print(wins)


main()
