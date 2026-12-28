import sys


def main():
    sys.setrecursionlimit(5000)
    n, m, k, *data = map(int, sys.stdin.buffer.read().split())
    room = data[:m]
    wishes = [[] for _ in range(n)]
    for helper, shift in zip(data[m::2], data[m + 1 :: 2]):
        wishes[helper - 1].append(shift - 1)

    groups = [[] for _ in range(m)]

    def place(helper, asked):
        for shift in wishes[helper]:
            if shift in asked:
                continue
            asked.add(shift)
            group = groups[shift]
            if len(group) < room[shift]:
                group.append(helper)
                return True
            for i, other in enumerate(group):
                if place(other, asked):
                    group[i] = helper
                    return True
        return False

    print(sum(place(helper, set()) for helper in range(n)))


main()
