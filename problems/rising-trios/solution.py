import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    speeds = data[1 : 1 + data[0]]
    rank = {speed: i for i, speed in enumerate(sorted(set(speeds)), 1)}
    size = len(rank)

    singles = [0] * (size + 1)
    pairs = [0] * (size + 1)
    trios = 0
    for speed in speeds:
        at = rank[speed]

        slower = rising = 0
        i = at - 1
        while i > 0:
            slower += singles[i]
            rising += pairs[i]
            i &= i - 1
        trios += rising

        i = at
        while i <= size:
            singles[i] += 1
            pairs[i] += slower
            i += i & -i

    print(trios)


main()
