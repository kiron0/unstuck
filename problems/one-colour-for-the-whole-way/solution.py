import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    links = [[] for _ in range(n + 1)]
    end = 2 + 3 * (n - 1)
    for a, b, colour in zip(data[2:end:3], data[3:end:3], data[4:end:3]):
        links[a].append((b, colour - 1))
        links[b].append((a, colour - 1))

    first = [0] * (n + 1)
    depth = [0] * (n + 1)
    counts = [[0] * 20] * (n + 1)
    huts = [1]
    for hut in huts:
        for other, colour in links[hut]:
            if other == first[hut]:
                continue
            first[other] = hut
            depth[other] = depth[hut] + 1
            row = counts[hut][:]
            row[colour] += 1
            counts[other] = row
            huts.append(other)
    above = [first]
    while 2 ** len(above) < n:
        last = above[-1]
        above.append([last[hut] for hut in last])

    def meet(a, b):
        if depth[a] < depth[b]:
            a, b = b, a
        steps = depth[a] - depth[b]
        row = 0
        while steps:
            if steps & 1:
                a = above[row][a]
            steps >>= 1
            row += 1
        if a == b:
            return a
        for jumps in reversed(above):
            if jumps[a] != jumps[b]:
                a = jumps[a]
                b = jumps[b]
        return first[a]

    answers = []
    for a, b in zip(data[end::2], data[end + 1::2]):
        top = meet(a, b)
        most = max([x + y - 2 * z for x, y, z in zip(counts[a], counts[b], counts[top])])
        answers.append(depth[a] + depth[b] - 2 * depth[top] - most)
    print("\n".join(map(str, answers)))


main()
