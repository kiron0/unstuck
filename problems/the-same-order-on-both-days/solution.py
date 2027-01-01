import sys


def main():
    n, *numbers = map(int, sys.stdin.buffer.read().split())
    places = [0] * (n + 1)
    for place, runner in enumerate(numbers[n:], 1):
        places[runner] = place

    tree = [0] * (n + 1)
    groups = 0
    for seen, runner in enumerate(numbers[:n]):
        place = places[runner]
        before = 0
        i = place
        while i:
            before += tree[i]
            i &= i - 1
        groups += before * (n - place - seen + before)
        i = place
        while i <= n:
            tree[i] += 1
            i += i & -i
    print(groups)


main()
