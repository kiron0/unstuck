import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, k = data[0], data[1]
    colour = data[2 : 2 + n]

    count = [0] * (k + 1)
    present = left = 0
    best = n + 1
    for right, c in enumerate(colour):
        if count[c] == 0:
            present += 1
        count[c] += 1
        while present == k:
            best = min(best, right - left + 1)
            count[colour[left]] -= 1
            if count[colour[left]] == 0:
                present -= 1
            left += 1

    print(-1 if best > n else best)


main()
