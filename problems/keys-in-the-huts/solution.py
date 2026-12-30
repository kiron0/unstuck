import sys


def main():
    first, *lines = sys.stdin.read().splitlines()
    n = int(first)
    found = [False] * (n + 1)
    found[1] = True
    huts = [1]
    for hut in huts:
        for key in map(int, lines[hut - 1].split()[1:]):
            if not found[key]:
                found[key] = True
                huts.append(key)
    locked = next((hut for hut in range(1, n + 1) if not found[hut]), 0)
    print(len(huts), locked)


main()
