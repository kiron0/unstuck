import sys


def main():
    n, _, *numbers = map(int, sys.stdin.buffer.read().split())
    following = [0] + numbers[:n]
    coming = [0] * (n + 1)
    for stone in following[1:]:
        coming[stone] += 1
    peeled = [stone for stone in range(1, n + 1) if not coming[stone]]
    for stone in peeled:
        goal = following[stone]
        coming[goal] -= 1
        if not coming[goal]:
            peeled.append(goal)

    ring = [0] * (n + 1)
    place = [0] * (n + 1)
    entry = [0] * (n + 1)
    depth = [0] * (n + 1)
    rings = [0]
    for start in range(1, n + 1):
        if not coming[start] or ring[start]:
            continue
        length = 0
        stone = start
        while not ring[stone]:
            ring[stone] = len(rings)
            place[stone] = length
            entry[stone] = stone
            length += 1
            stone = following[stone]
        rings.append(length)
    for stone in reversed(peeled):
        goal = following[stone]
        ring[stone] = ring[goal]
        entry[stone] = entry[goal]
        depth[stone] = depth[goal] + 1

    jumps = [following]
    while 2 ** len(jumps) < n:
        last = jumps[-1]
        jumps.append([last[stone] for stone in last])

    answers = []
    for a, b in zip(numbers[n::2], numbers[n + 1::2]):
        steps = depth[a] - depth[b]
        if ring[a] != ring[b] or steps < 0:
            answers.append(-1)
        elif depth[b] == 0:
            answers.append(depth[a] + (place[b] - place[entry[a]]) % rings[ring[b]])
        else:
            row = 0
            while steps >> row:
                if steps >> row & 1:
                    a = jumps[row][a]
                row += 1
            answers.append(steps if a == b else -1)
    print("\n".join(map(str, answers)))


main()
