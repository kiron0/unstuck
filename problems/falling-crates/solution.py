import sys


def main():
    n, w, *crates = map(int, sys.stdin.buffer.read().split())
    highest = [0] * (2 * w)
    mark = [0] * (2 * w)

    tops = []
    for a, b, h in zip(crates[::3], crates[1::3], crates[2::3]):
        parts = []
        low, high = a - 1 + w, b + w
        while low < high:
            if low & 1:
                parts.append(low)
                low += 1
            if high & 1:
                high -= 1
                parts.append(high)
            low >>= 1
            high >>= 1

        above = set()
        for part in (a - 1 + w, b - 1 + w):
            part >>= 1
            while part and part not in above:
                above.add(part)
                part >>= 1

        top = h + max(max(highest[part] for part in parts), max((mark[part] for part in above), default=0))
        for part in parts:
            highest[part] = mark[part] = top
        for part in above:
            if highest[part] < top:
                highest[part] = top
        tops.append(top)

    print("\n".join(map(str, tops)))


main()
