import sys
from bisect import bisect_right
from itertools import accumulate


def main():
    n, k, *chapters = map(int, sys.stdin.buffer.read().split())
    until = [0, *accumulate(chapters)]

    def evenings(limit):
        count = 0
        done = 0
        while done < n:
            if count > k:
                return count
            done = bisect_right(until, until[done] + limit) - 1
            count += 1
        return count

    low, high = max(chapters), until[-1]
    while low < high:
        middle = (low + high) // 2
        if evenings(middle) <= k:
            high = middle
        else:
            low = middle + 1

    print(low, evenings(low))


main()
