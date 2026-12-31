import sys


def main():
    n, s, k, *numbers = map(int, sys.stdin.buffer.read().split())
    friends = [[] for _ in range(n + 1)]
    for a, b in zip(numbers[::2], numbers[1::2]):
        friends[a].append(b)
        friends[b].append(a)

    knows = bytearray(n + 1)
    knows[s] = 1
    wave = [s]
    for _ in range(k):
        ahead = []
        for person in wave:
            for other in friends[person]:
                if not knows[other]:
                    knows[other] = 1
                    ahead.append(other)
        wave = ahead
        if not wave:
            break
    print(*sorted(wave) or "-")


main()
