import sys
from itertools import combinations


def main():
    n, m, k, *values = map(int, sys.stdin.read().split())
    before = [0] * n
    for a, b in zip(values[::2], values[1::2]):
        before[b - 1] |= 1 << (a - 1)

    full = (1 << n) - 1
    seen = {0}
    wave = [0]
    days = 0
    while full not in seen:
        following = []
        for done in wave:
            jobs = [
                1 << job
                for job in range(n)
                if done & before[job] == before[job] and not done >> job & 1
            ]
            for choice in combinations(jobs, min(k, len(jobs))):
                reached = done | sum(choice)
                if reached not in seen:
                    seen.add(reached)
                    following.append(reached)
        wave = following
        days += 1
    print(days)


main()
