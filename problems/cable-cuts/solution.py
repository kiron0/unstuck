import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, q = data[0], data[1], data[2]
    ends = data[3 : 3 + 2 * m]
    cuts = [cut - 1 for cut in data[3 + 2 * m : 3 + 2 * m + q]]

    leader = list(range(n + 1))
    groups = n

    def find(house):
        while leader[house] != house:
            leader[house] = leader[leader[house]]
            house = leader[house]
        return house

    def join(cable):
        nonlocal groups
        a = find(ends[2 * cable])
        b = find(ends[2 * cable + 1])
        if a != b:
            groups -= 1
            leader[a] = b

    fails = set(cuts)
    for cable in range(m):
        if cable not in fails:
            join(cable)

    answer = []
    for cable in reversed(cuts):
        answer.append(groups)
        join(cable)

    print(*reversed(answer))


main()
