import sys


def main():
    start, *events = sys.stdin.read().strip().split("\n")
    n = int(start.split()[0])

    parent = list(range(n + 1))
    higher = [0] * (n + 1)
    size = [1] * (n + 1)

    def climb(hut):
        total = 0
        while parent[hut] != hut:
            total += higher[hut]
            hut = parent[hut]
        return hut, total

    answers = []
    for event in events:
        kind, a, b, *rest = event.split()
        first, one = climb(int(a))
        second, other = climb(int(b))
        if kind == "?":
            answers.append(str(other - one) if first == second else "unknown")
            continue
        d = int(rest[0])
        if first == second:
            if other - one != d:
                answers.append("wrong")
            continue
        gap = d + one - other
        if size[first] < size[second]:
            first, second, gap = second, first, -gap
        parent[second] = first
        higher[second] = gap
        size[first] += size[second]

    print("\n".join(answers))


main()
