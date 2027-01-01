import sys


def main():
    rocks = list(map(int, sys.stdin.read().split()))[1:]
    never = float("inf")
    lifts = [never, 1, 0, 1]
    for rock in rocks:
        lifts[rock] = never
        best = min(lifts)
        for track in (1, 2, 3):
            if track != rock and lifts[track] > best + 1:
                lifts[track] = best + 1
    print(min(lifts))


main()
