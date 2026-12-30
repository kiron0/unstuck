import sys


def main():
    _, price, *stamps = map(int, sys.stdin.read().split())
    ways = [1] + [0] * price
    for stamp in stamps:
        for total in range(stamp, price + 1):
            ways[total] = (ways[total] + ways[total - stamp]) % 1000000007
    print(ways[price])


main()
