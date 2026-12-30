import sys


def main():
    first, digits = sys.stdin.read().split()
    k = int(first)
    longest = len(first)
    n = len(digits)
    ways = [0] * (n + longest + 1)
    ways[0] = 1
    for start in range(n):
        if digits[start] == "0":
            continue
        count = ways[start] % 1000000007
        page = 0
        for end, digit in enumerate(digits[start : start + longest], start + 1):
            page = page * 10 + int(digit)
            if page > k:
                break
            ways[end] += count
    print(ways[n] % 1000000007)


main()
