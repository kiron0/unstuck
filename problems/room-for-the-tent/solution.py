import sys


def main():
    size, *park = sys.stdin.read().split("\n")
    n, m = map(int, size.split())
    bars = [0] * (m + 1)
    most = 0
    for row in park[:n]:
        bars = [bar + 1 if square == "." else 0 for bar, square in zip(bars, row)]
        bars.append(0)
        rising = []
        for col, bar in enumerate(bars):
            start = col
            while rising and rising[-1][0] > bar:
                height, start = rising.pop()
                if height * (col - start) > most:
                    most = height * (col - start)
            rising.append((bar, start))
    print(most)


main()
