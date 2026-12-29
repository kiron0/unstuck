import sys


def main():
    (n, p), *lines = [list(map(int, line.split())) for line in sys.stdin.read().strip().split("\n")]
    minutes = lines[:p]
    trips = sorted(lines[p:])
    sys.setrecursionlimit(5000)

    followers = [
        [j for j in range(i + 1, n) if arrive + minutes[end - 1][trips[j][2] - 1] <= trips[j][0]]
        for i, (_, arrive, _, end) in enumerate(trips)
    ]
    before = [-1] * n

    def link(trip, asked):
        for other in followers[trip]:
            if before[other] < 0:
                before[other] = trip
                return True
        for other in followers[trip]:
            if other in asked:
                continue
            asked.add(other)
            if link(before[other], asked):
                before[other] = trip
                return True
        return False

    print(n - sum(link(trip, set()) for trip in reversed(range(n))))


main()
