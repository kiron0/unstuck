import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    joy = data[:n + 1]
    joined = [[] for _ in range(n + 1)]
    for i in range(n + 1, 3 * n - 1, 2):
        a, b = data[i], data[i + 1]
        joined[a].append(b)
        joined[b].append(a)

    above = [0] * (n + 1)
    order = [1]
    for place in order:
        for near in joined[place]:
            if near != above[place]:
                above[near] = place
                order.append(near)

    scale = 1 << 18
    down = [0] * (n + 1)
    best = None
    for place in reversed(order):
        own = joy[place] * scale - 1
        whole = own + down[place]
        if best is None or whole > best:
            best = whole
        top = above[place]
        way = whole
        if way > 0 and top:
            across = joy[top] * scale - 1 + down[top] + way
            if across > best:
                best = across
            if way > down[top]:
                down[top] = way

    total = -(-best // scale)
    print(total, total * scale - best)


main()
