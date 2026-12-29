import sys
from random import getrandbits


def main():
    n, q, *data = map(int, sys.stdin.buffer.read().split())
    marks = {spice: getrandbits(61) for spice in set(data[: 2 * n])}

    def sums(spices):
        used = set()
        total = 0
        result = [0]
        for spice in spices:
            if spice not in used:
                used.add(spice)
                total += marks[spice]
            result.append(total)
        return result

    first = sums(data[:n])
    second = sums(data[n : 2 * n])
    questions = zip(data[2 * n :: 2], data[2 * n + 1 :: 2])
    print("\n".join("Yes" if first[x] == second[y] else "No" for x, y in questions))


main()
