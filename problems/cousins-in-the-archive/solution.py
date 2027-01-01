import sys
from bisect import bisect_left, bisect_right


def main():
    n, q, *numbers = map(int, sys.stdin.buffer.read().split())
    parents = [0, *numbers[:n]]
    children = [[] for _ in range(n + 1)]
    for person in range(1, n + 1):
        children[parents[person]].append(person)

    level = [-1] * (n + 1)
    number = [0] * (n + 1)
    people = []
    levels = []
    stack = children[0][:]
    while stack:
        person = stack.pop()
        number[person] = len(people)
        people.append(person)
        deep = level[person] = level[parents[person]] + 1
        if deep == len(levels):
            levels.append([])
        levels[deep].append(number[person])
        stack.extend(children[person])

    size = [1] * (n + 1)
    for person in reversed(people):
        size[parents[person]] += size[person]

    answers = []
    for person, up in zip(numbers[n::2], numbers[n + 1::2]):
        deep = level[person]
        if deep < up:
            answers.append(0)
            continue
        above = levels[deep - up]
        start = above[bisect_right(above, number[person]) - 1]
        end = start + size[people[start]]
        answers.append(bisect_left(levels[deep], end) - bisect_left(levels[deep], start) - 1)
    print(*answers)


main()
