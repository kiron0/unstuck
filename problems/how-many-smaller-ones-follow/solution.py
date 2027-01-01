import sys


def main():
    n, *weights = map(int, sys.stdin.read().split())
    ranks = {weight: i for i, weight in enumerate(sorted(set(weights)), 1)}
    size = len(ranks) + 1
    tree = [0] * size
    answers = []
    for weight in reversed(weights):
        rank = ranks[weight]
        i = rank - 1
        count = 0
        while i > 0:
            count += tree[i]
            i -= i & -i
        answers.append(count)
        while rank < size:
            tree[rank] += 1
            rank += rank & -rank
    print(*reversed(answers))


main()
