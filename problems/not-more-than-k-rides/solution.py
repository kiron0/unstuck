import sys


def main():
    n, _, start, goal, rides, *numbers = map(int, sys.stdin.buffer.read().split())
    out = [[] for _ in range(n + 1)]
    for a, b, price in zip(numbers[::3], numbers[1::3], numbers[2::3]):
        out[a].append((b, price))

    never = 10 ** 18
    best = [never] * (n + 1)
    best[start] = 0
    changed = {start: 0}
    for _ in range(rides):
        following = {}
        for town, cost in changed.items():
            for other, price in out[town]:
                offer = cost + price
                if offer < best[other] and offer < following.get(other, never):
                    following[other] = offer
        for town, cost in following.items():
            best[town] = cost
        changed = following
    print(-1 if best[goal] == never else best[goal])


main()
