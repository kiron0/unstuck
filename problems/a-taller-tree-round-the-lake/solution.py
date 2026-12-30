import sys


def main():
    n, *trees = map(int, sys.stdin.buffer.read().split())
    steps = [-1] * n
    waiting = []
    for i, tree in enumerate(trees + trees):
        while waiting and trees[waiting[-1]] < tree:
            place = waiting.pop()
            steps[place] = i - place
        if i < n:
            waiting.append(i)
    print(*steps)


main()
