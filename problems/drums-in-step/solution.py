import sys


def main():
    _, *beats = map(int, sys.stdin.read().split())
    beats.sort()
    most = beats[-1]
    best = [0] * (most + 1)
    for beat in beats:
        best[beat] = 1
    for beat in beats:
        value = best[beat] + 1
        for multiple in range(2 * beat, most + 1, beat):
            if 0 < best[multiple] < value:
                best[multiple] = value
    print(max(best))


main()
