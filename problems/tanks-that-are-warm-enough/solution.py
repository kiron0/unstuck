import sys
from bisect import bisect_left, bisect_right


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    tanks = list(map(int, data[2 : 2 + n]))
    kinds = data[2 + n :: 3]
    first = list(map(int, data[3 + n :: 3]))
    second = list(map(int, data[4 + n :: 3]))
    values = sorted({*tanks, *(b for kind, b in zip(kinds, second) if kind == "set")})
    place = {value: i for i, value in enumerate(values, 1)}
    size = len(values)
    tree = [0] * (size + 1)

    def change(value, by):
        at = place[value]
        while at <= size:
            tree[at] += by
            at += at & -at

    def count(at):
        total = 0
        while at:
            total += tree[at]
            at &= at - 1
        return total

    for tank in tanks:
        change(tank, 1)
    answers = []
    for kind, a, b in zip(kinds, first, second):
        if kind == "ask":
            answers.append(count(bisect_right(values, b)) - count(bisect_left(values, a)))
        else:
            change(tanks[a - 1], -1)
            change(b, 1)
            tanks[a - 1] = b
    print("\n".join(map(str, answers)))


main()
