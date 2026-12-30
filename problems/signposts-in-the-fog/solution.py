import sys


def main():
    n, *arms = map(int, sys.stdin.read().split())
    arms = [arm - 1 for arm in arms]
    position = [-1] * n
    seen = [0] * n
    for start in range(n):
        walk = []
        at = start
        while position[at] < 0:
            position[at] = len(walk)
            walk.append(at)
            at = arms[at]
        if not seen[at]:
            first = position[at]
            for place in walk[first:]:
                seen[place] = len(walk) - first
        for place in reversed(walk):
            if not seen[place]:
                seen[place] = seen[arms[place]] + 1
    print(*seen)


main()
