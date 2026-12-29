import sys


def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    after = [0, 0, *map(int, lines[1].split())]

    size = [1] * (n + 1)
    for point in range(n, 1, -1):
        size[after[point]] += size[point]

    place = [1] * (n + 1)
    unused = [2] * (n + 1)
    for point in range(2, n + 1):
        below = after[point]
        place[point] = unused[below]
        unused[below] += size[point]
        unused[point] = place[point] + 1

    tree = [0] * (n + 1)

    def total(end):
        result = 0
        while end > 0:
            result += tree[end]
            end &= end - 1
        return result

    answers = []
    for line in lines[2 : q + 2]:
        kind, *values = line.split()
        point = int(values[0])
        if kind == "+":
            litres = int(values[1])
            i = place[point]
            while i <= n:
                tree[i] += litres
                i += i & -i
        else:
            answers.append(total(place[point] + size[point] - 1) - total(place[point] - 1))

    print("\n".join(map(str, answers)))


main()
