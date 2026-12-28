from itertools import accumulate
from operator import add


def main():
    n = int(input())
    piles = list(map(int, input().split())) * 2
    up_to = [0, *accumulate(piles)]

    right = [[0] for _ in piles]
    left = [[0] for _ in range(2 * n + 1)]
    for length in range(2, n + 1):
        for start in range(2 * n - length + 1):
            end = start + length
            cheapest = min(map(add, right[start], reversed(left[end])))
            effort = cheapest + up_to[end] - up_to[start]
            right[start].append(effort)
            left[end].append(effort)

    print(min(right[start][n - 1] for start in range(n)))


main()
