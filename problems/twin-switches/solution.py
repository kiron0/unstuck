import sys

BITS = 20


def main():
    n, k, *panels = map(int, sys.stdin.buffer.read().split())

    best = 0
    for bit in range(BITS - 1, -1, -1):
        wanted = best | 1 << bit
        last = {}
        for i, panel in enumerate(panels):
            beginning = panel >> bit
            partner = last.get(beginning ^ wanted >> bit)
            if partner is not None and i - partner <= k:
                best = wanted
                break
            last[beginning] = i

    print(best)


main()
