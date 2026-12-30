import sys


def main():
    n, *ends = map(int, sys.stdin.buffer.read().split())
    near = [[] for _ in range(n + 1)]
    for one, other in zip(ends[::2], ends[1::2]):
        near[one].append(other)
        near[other].append(one)

    order = [(1, 0)]
    for house, front in order:
        order.extend((other, house) for other in near[house] if other != front)

    without = [0] * (n + 1)
    gain = [0] * (n + 1)
    for house, front in reversed(order):
        without[front] += without[house] + gain[house]
        if not gain[house]:
            gain[front] = 1
    print(without[1] + gain[1])


main()
