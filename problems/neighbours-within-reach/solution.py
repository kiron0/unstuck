import sys


def main():
    n, k, *numbers = map(int, sys.stdin.read().split())
    near = [[] for _ in range(n + 1)]
    for i in range(0, 3 * n - 3, 3):
        a, b, length = numbers[i : i + 3]
        near[a].append((b, length))
        near[b].append((a, length))
    removed = [False] * (n + 1)

    def walk(start, first):
        order = [(start, 0, first)]
        for house, parent, distance in order:
            for other, length in near[house]:
                if other != parent and not removed[other]:
                    order.append((other, house, distance + length))
        return order

    def count(order):
        distances = sorted(entry[2] for entry in order)
        pairs = 0
        low = 0
        high = len(distances) - 1
        while low < high:
            if distances[low] + distances[high] <= k:
                pairs += high - low
                low += 1
            else:
                high -= 1
        return pairs

    def centre(start):
        order = walk(start, 0)
        size = {}
        for house, parent, _ in reversed(order):
            own = size.get(house, 0) + 1
            if 2 * own >= len(order):
                return house
            size[parent] = size.get(parent, 0) + own

    pairs = 0
    parts = [1]
    while parts:
        middle = centre(parts.pop())
        pairs += count(walk(middle, 0))
        removed[middle] = True
        for other, length in near[middle]:
            if not removed[other]:
                pairs -= count(walk(other, length))
                parts.append(other)
    print(pairs)


main()
