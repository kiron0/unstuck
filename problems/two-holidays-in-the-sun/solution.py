import sys
from itertools import accumulate


def main():
    n, a, b, *days = map(int, sys.stdin.buffer.read().split())
    total = [0, *accumulate(days)]
    most = 0
    for first, second in (a, b), (b, a):
        early = [total[i + first] - total[i] for i in range(n - first - second + 1)]
        late = [total[i + second] - total[i] for i in range(first, n - second + 1)]
        most = max(most, max(map(sum, zip(accumulate(early, max), late))))
    print(most)


main()
