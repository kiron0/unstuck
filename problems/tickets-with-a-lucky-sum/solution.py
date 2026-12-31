import sys


def main():
    mod = 1000000007
    limit, line = sys.stdin.read().split()
    d = int(line)

    smaller = [0] * d
    equal = 0
    for border in map(int, limit):
        turned = [smaller[-digit % d:] + smaller[:-digit % d] for digit in range(10)]
        smaller = [sum(counts) % mod for counts in zip(*turned)]
        for digit in range(border):
            smaller[(equal + digit) % d] += 1
        equal = (equal + border) % d
    print((smaller[0] + (equal == 0) - 1) % mod)


main()
