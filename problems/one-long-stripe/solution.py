import sys


def main():
    n, k, *tiles = map(int, sys.stdin.buffer.read().split())
    count = [0] * (n + 1)
    most = left = longest = first = 0
    for right, colour in enumerate(tiles):
        count[colour] += 1
        if count[colour] > most:
            most = count[colour]
        if right - left + 1 - most > k:
            count[tiles[left]] -= 1
            left += 1
        if right - left + 1 > longest:
            longest = right - left + 1
            first = left + 1
    print(longest, first)


main()
