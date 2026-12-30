import sys
from bisect import bisect_right


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    k = data[1]
    groups = sorted(zip(data[3::2], data[2::2]))
    free = [0] * k
    happy = 0
    for end, start in groups:
        court = bisect_right(free, start)
        if court:
            free.pop(court - 1)
            free.append(end)
            happy += 1
    print(happy)


main()
