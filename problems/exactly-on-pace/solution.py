import sys


def main():
    n, k, *days = map(int, sys.stdin.buffer.read().split())

    seen = {0: 1}
    lead = stretches = 0
    for day in days:
        lead += day - k
        before = seen.get(lead, 0)
        stretches += before
        seen[lead] = before + 1

    print(stretches)


main()
