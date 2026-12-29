import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    end = 2 + 3 * (n - 1)
    roads = [[] for _ in range(n + 1)]
    for one, other, length in zip(data[2:end:3], data[3:end:3], data[4:end:3]):
        roads[one].append((other, length))
        roads[other].append((one, length))

    hubs = [[] for _ in range(n + 1)]
    done = [False] * (n + 1)
    size = [0] * (n + 1)
    starts = [1]
    while starts:
        start = starts.pop()
        piece = [(start, 0)]
        for village, above in piece:
            size[village] = 1
            for next, _ in roads[village]:
                if next != above and not done[next]:
                    piece.append((next, village))
        i = len(piece) - 1
        while 2 * size[piece[i][0]] < len(piece):
            village, above = piece[i]
            size[above] += size[village]
            i -= 1

        middle = piece[i][0]
        piece = [(middle, 0, 0)]
        for village, above, way in piece:
            hubs[village].append((middle, way))
            for next, length in roads[village]:
                if next != above and not done[next]:
                    piece.append((next, village, way + length))
        done[middle] = True
        starts.extend(next for next, _ in roads[middle] if not done[next])

    best = [float("inf")] * (n + 1)
    for hub, way in hubs[1]:
        best[hub] = way
    answers = []
    for kind, village in zip(data[end::2], data[end + 1 :: 2]):
        if kind == 1:
            for hub, way in hubs[village]:
                if way < best[hub]:
                    best[hub] = way
        else:
            answers.append(min([best[hub] + way for hub, way in hubs[village]]))
    print("\n".join(map(str, answers)))


main()
