import sys


def main():
    passports = list(map(int, sys.stdin.read().split()))[1:]
    largest = 0
    for country in range(30):
        stamp = 1 << country
        largest = max(largest, len([1 for stamps in passports if stamps & stamp]))
    print(largest)


main()
