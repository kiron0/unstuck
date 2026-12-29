import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[:2]
    minutes = [data[2 + i * m : 2 + (i + 1) * m] for i in range(n)]
    share = [0] * n
    price = [0] * m
    owner = [-1] * m

    for actor in range(n):
        gaps = [float("inf")] * m
        before = [-1] * m
        open = list(range(m))
        reached = []
        who, at, distance = actor, -1, 0
        while True:
            row = minutes[who]
            extra = distance - share[who]
            best = float("inf")
            for costume in open:
                gap = row[costume] - price[costume] + extra
                if gap < gaps[costume]:
                    gaps[costume] = gap
                    before[costume] = at
                else:
                    gap = gaps[costume]
                if gap < best:
                    best = gap
                    next = costume
            distance = best
            at = next
            if owner[at] < 0:
                break
            open.remove(at)
            reached.append(at)
            who = owner[at]

        share[actor] += distance
        for costume in reached:
            share[owner[costume]] += distance - gaps[costume]
            price[costume] -= distance - gaps[costume]
        while at >= 0:
            owner[at] = owner[before[at]] if before[at] >= 0 else actor
            at = before[at]

    print(sum(minutes[who][costume] for costume, who in enumerate(owner) if who >= 0))


main()
