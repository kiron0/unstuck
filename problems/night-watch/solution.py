import sys


def main():
    n, m, *numbers = map(int, sys.stdin.buffer.read().split())

    leaving = [[] for _ in range(n + 1)]
    extra = [0] * (n + 1)
    for a, b in zip(numbers[::2], numbers[1::2]):
        leaving[a].append(b)
        extra[a] += 1
        extra[b] -= 1
    if extra[1] > 1 or sum(map(abs, extra)) != 2 * extra[1]:
        print(-1)
        return
    for rooms in leaving:
        rooms.sort(reverse=True)

    route = []
    stack = [1]
    while stack:
        rooms = leaving[stack[-1]]
        if rooms:
            stack.append(rooms.pop())
        else:
            route.append(stack.pop())

    print(-1 if len(route) <= m else " ".join(map(str, reversed(route))))


main()
