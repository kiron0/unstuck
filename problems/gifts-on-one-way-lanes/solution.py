import sys


def main():
    n, m, *numbers = map(int, sys.stdin.buffer.read().split())
    gifts = [0] + numbers[:n]
    out = [[] for _ in range(n + 1)]
    back = [[] for _ in range(n + 1)]
    for a, b in zip(numbers[n::2], numbers[n + 1::2]):
        out[a].append(b)
        back[b].append(a)

    seen = [False] * (n + 1)
    finished = []
    for start in range(1, n + 1):
        if seen[start]:
            continue
        seen[start] = True
        path = [start]
        while path:
            square = path[-1]
            if out[square]:
                other = out[square].pop()
                if not seen[other]:
                    seen[other] = True
                    path.append(other)
            else:
                finished.append(square)
                path.pop()

    group = [-1] * (n + 1)
    best = []
    for start in reversed(finished):
        if group[start] >= 0:
            continue
        name = len(best)
        group[start] = name
        members = [start]
        before = 0
        for square in members:
            for other in back[square]:
                if group[other] < 0:
                    group[other] = name
                    members.append(other)
                elif group[other] != name:
                    before = max(before, best[group[other]])
        best.append(before + sum(gifts[square] for square in members))
    print(max(best))


main()
