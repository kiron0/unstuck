import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    joined = [[] for _ in range(n + 1)]
    for i in range(n + 2, 3 * n, 2):
        a, b = data[i], data[i + 1]
        joined[a].append(b)
        joined[b].append(a)

    above = [0] * (n + 1)
    level = [0] * (n + 1)
    order = [1]
    for hut in order:
        for near in joined[hut]:
            if near != above[hut]:
                above[near] = hut
                level[near] = level[hut] + 1
                order.append(near)

    size = [1] * (n + 1)
    size[0] = 0
    main_branch = [0] * (n + 1)
    for hut in order[:0:-1]:
        up = above[hut]
        size[up] += size[hut]
        if size[hut] > size[main_branch[up]]:
            main_branch[up] = hut

    top = [0] * (n + 1)
    place = [0] * (n + 1)
    tree = [0] * n
    for start in order:
        if top[start]:
            continue
        hut = start
        while hut:
            top[hut] = start
            place[hut] = len(tree)
            tree.append(data[hut + 1])
            hut = main_branch[hut]
    for i in range(n - 1, 0, -1):
        tree[i] = max(tree[2 * i], tree[2 * i + 1])

    def deepest(low, high):
        most = 0
        high += 1
        while low < high:
            if low & 1:
                if tree[low] > most:
                    most = tree[low]
                low += 1
            if high & 1:
                high -= 1
                if tree[high] > most:
                    most = tree[high]
            low >>= 1
            high >>= 1
        return most

    answers = []
    for i in range(3 * n, len(data), 3):
        kind, a, b = data[i : i + 3]
        if kind == 1:
            spot = place[a]
            tree[spot] = b
            while spot > 1:
                spot >>= 1
                tree[spot] = max(tree[2 * spot], tree[2 * spot + 1])
            continue
        most = 0
        while top[a] != top[b]:
            if level[top[a]] < level[top[b]]:
                a, b = b, a
            most = max(most, deepest(place[top[a]], place[a]))
            a = above[top[a]]
        low, high = sorted((place[a], place[b]))
        answers.append(max(most, deepest(low, high)))
    print("\n".join(map(str, answers)))


main()
