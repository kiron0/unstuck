import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    events = []
    for i in range(1, len(data), 4):
        x1, y1, x2, y2 = data[i : i + 4]
        if x1 == x2:
            events.append((x1, 1, min(y1, y2), max(y1, y2)))
        else:
            events.append((min(x1, x2), 0, y1, 0))
            events.append((max(x1, x2), 2, y1, 0))
    events.sort()
    top = 1000001
    tree = [0] * (top + 1)

    def up_to(height):
        total = 0
        i = height + 1
        while i > 0:
            total += tree[i]
            i -= i & -i
        return total

    crossings = 0
    for _, kind, low, high in events:
        if kind == 1:
            crossings += up_to(high) - up_to(low - 1)
        else:
            i = low + 1
            while i <= top:
                tree[i] += 1 - kind
                i += i & -i
    print(crossings)


main()
