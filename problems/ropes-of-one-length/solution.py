import sys


def main():
    a, b, k = map(int, input().split())
    trees = [tuple(map(int, input().split())) for _ in range(a)]
    poles = [tuple(map(int, input().split())) for _ in range(b)]
    sys.setrecursionlimit(10000)
    pairs = sorted(
        ((x - u) ** 2 + (y - v) ** 2, tree, pole)
        for tree, (x, y) in enumerate(trees)
        for pole, (u, v) in enumerate(poles)
    )

    def enough(limit):
        allowed = [[] for _ in range(a)]
        for distance, tree, pole in pairs:
            if distance > limit:
                break
            allowed[tree].append(pole)
        tree_at = [-1] * b

        def find_pole(tree, asked):
            for pole in allowed[tree]:
                if tree_at[pole] == -1:
                    tree_at[pole] = tree
                    return True
            for pole in allowed[tree]:
                if pole not in asked:
                    asked.add(pole)
                    if find_pole(tree_at[pole], asked):
                        tree_at[pole] = tree
                        return True
            return False

        return sum(find_pole(tree, set()) for tree in range(a)) >= k

    low, high = 0, len(pairs) - 1
    while low < high:
        middle = (low + high) // 2
        if enough(pairs[middle][0]):
            high = middle
        else:
            low = middle + 1
    print(pairs[low][0])


main()
