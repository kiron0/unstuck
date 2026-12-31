import sys


def main():
    n, _, *numbers = map(int, sys.stdin.read().split())
    near = [[] for _ in range(n)]
    for a, b in zip(numbers[::2], numbers[1::2]):
        near[a - 1].append((b - 1, 1 << (b - 1)))
        near[b - 1].append((a - 1, 1 << (a - 1)))

    full = (1 << n) - 1
    seen = [bytearray(full + 1) for _ in range(n)]
    wave = [(room, 1 << room) for room in range(n)]
    steps = 0
    while all(dark != full for _, dark in wave):
        ahead = []
        for place, dark in wave:
            for room, bit in near[place]:
                more = dark | bit
                if not seen[room][more]:
                    seen[room][more] = 1
                    ahead.append((room, more))
        wave = ahead
        steps += 1
    print(steps)


main()
