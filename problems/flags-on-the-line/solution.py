import sys


def main():
    _, *flags = sys.stdin.read().split()
    mod = 1000000007
    ending = {}
    total = 0
    for flag in flags:
        fresh = total + 1
        total = (total + fresh - ending.get(flag, 0)) % mod
        ending[flag] = fresh
    print(total)


main()
