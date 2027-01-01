import sys


def best_up_to(limits):
    sums = []
    waiting = []
    for i, limit in enumerate(limits):
        while waiting and limits[waiting[-1]] > limit:
            waiting.pop()
        if waiting:
            sums.append(sums[waiting[-1]] + limit * (i - waiting[-1]))
        else:
            sums.append(limit * (i + 1))
        waiting.append(i)
    return sums


def main():
    _, *limits = map(int, sys.stdin.read().split())
    left = best_up_to(limits)
    right = best_up_to(limits[::-1])[::-1]
    print(max(a + b - limit for a, b, limit in zip(left, right, limits)))


main()
