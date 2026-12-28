import sys
from itertools import accumulate


def main():
    n, *rowers = map(int, sys.stdin.buffer.read().split())
    total = [0, *accumulate(rowers)]
    rowers.append(0)

    stack = [-1]
    best = 0
    for i, strength in enumerate(rowers):
        while len(stack) > 1 and rowers[stack[-1]] >= strength:
            weakest = rowers[stack.pop()]
            best = max(best, weakest * (total[i] - total[stack[-1] + 1]))
        stack.append(i)

    print(best)


main()
