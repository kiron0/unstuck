import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    first, second = data[1 : n + 1], data[n + 1 :]
    place = [0] * (n + 1)
    for i, hall in enumerate(second):
        place[hall] = i
    backwards = []
    open = [(0, 0, n)]
    while open:
        start, begin, size = open.pop()
        if size == 0:
            continue
        root = first[start]
        left = place[root] - begin
        backwards.append(root)
        open.append((start + 1, begin, left))
        open.append((start + left + 1, place[root] + 1, size - left - 1))
    print(*reversed(backwards))


main()
