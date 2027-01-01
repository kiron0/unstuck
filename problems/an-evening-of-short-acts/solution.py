import sys

PRIME = 1000000007


def main():
    n, total, *numbers = map(int, sys.stdin.read().split())
    acts = [(1 << i, numbers[2 * i], numbers[2 * i + 1]) for i in range(n)]
    table = {0: [1, 0, 0, 0]}
    minutes = {0: 0}
    programmes = 0
    for used in range(1 << n):
        ways = table.pop(used, None)
        if ways is None:
            continue
        time = minutes.pop(used)
        every = sum(ways)
        if time == total:
            programmes += every
            continue
        for bit, length, kind in acts:
            if used & bit or time + length > total:
                continue
            more = (every - ways[kind]) % PRIME
            if more:
                table.setdefault(used | bit, [0, 0, 0, 0])[kind] += more
                minutes[used | bit] = time + length
    print(programmes % PRIME)


main()
