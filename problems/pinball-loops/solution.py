import sys


def main():
    n, m, *data = map(int, sys.stdin.buffer.read().split())
    lanes = list(zip(data[::3], data[1::3], data[2::3]))

    into = [[] for _ in range(n + 1)]
    for a, b, _ in lanes:
        into[b].append(a)
    leads = [False] * (n + 1)
    leads[n] = True
    exits = [n]
    for bumper in exits:
        for earlier in into[bumper]:
            if not leads[earlier]:
                leads[earlier] = True
                exits.append(earlier)
    lanes = [lane for lane in lanes if leads[lane[1]]]

    score = [float("-inf")] * (n + 1)
    score[1] = 0
    for _ in range(n):
        improved = False
        for a, b, points in lanes:
            if score[a] + points > score[b]:
                score[b] = score[a] + points
                improved = True
        if not improved:
            break

    print("endless" if improved else score[n])


main()
