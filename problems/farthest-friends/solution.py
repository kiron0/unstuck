import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    paths = [[] for _ in range(n + 1)]
    for i in range(1, len(data), 3):
        a, b, c = data[i : i + 3]
        paths[a].append((b, c))
        paths[b].append((a, c))

    above = [0] * (n + 1)
    length = [0] * (n + 1)
    order = [1]
    for place in order:
        for other, c in paths[place]:
            if other != above[place]:
                above[other] = place
                length[other] = c
                order.append(other)

    deepest = [0] * (n + 1)
    many = [1] * (n + 1)
    longest = pairs = 0
    for place in reversed(order[1:]):
        up = above[place]
        far = deepest[place] + length[place]
        whole = deepest[up] + far
        if whole > longest:
            longest, pairs = whole, 0
        if whole == longest:
            pairs += many[up] * many[place]
        if far > deepest[up]:
            deepest[up], many[up] = far, many[place]
        elif far == deepest[up]:
            many[up] += many[place]

    print(longest, pairs)


main()
