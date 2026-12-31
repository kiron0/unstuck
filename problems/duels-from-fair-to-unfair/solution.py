import sys


def main():
    n, k, *strengths = map(int, sys.stdin.buffer.read().split())
    strengths.sort()

    def count(most):
        left = 0
        lefts = 0
        for strength in strengths:
            while strength - strengths[left] > most:
                left += 1
            lefts += left
        return n * (n - 1) // 2 - lefts

    low = 0
    high = strengths[-1] - strengths[0]
    while low < high:
        middle = (low + high) // 2
        if count(middle) >= k:
            high = middle
        else:
            low = middle + 1
    print(low)


main()
