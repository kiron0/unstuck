import sys


def main():
    _, k, *eggs = map(int, sys.stdin.buffer.read().split())
    first = {0: 0}
    count = {0: 1}
    rest = groups = longest = 0
    for day, amount in enumerate(eggs, 1):
        rest = (rest + amount) % k
        if rest in first:
            groups += count[rest]
            count[rest] += 1
            longest = max(longest, day - first[rest])
        else:
            first[rest] = day
            count[rest] = 1
    print(groups, longest)


main()
