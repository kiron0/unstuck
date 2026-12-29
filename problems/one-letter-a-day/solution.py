import sys
from collections import defaultdict


def main():
    start, goal, _, *words = sys.stdin.read().split()
    if goal not in words:
        print(-1)
        return

    def patterns(word):
        return [(i, word[:i] + word[i + 1 :]) for i in range(len(word))]

    boxes = defaultdict(list)
    for word in {start, *words}:
        for pattern in patterns(word):
            boxes[pattern].append(word)

    near, far = {start}, {goal}
    seen = {start, goal}
    days = 0
    while near:
        days += 1
        if len(near) > len(far):
            near, far = far, near
        after = {other for word in near for pattern in patterns(word) for other in boxes[pattern]}
        if not after.isdisjoint(far):
            print(days)
            return
        near = after - seen
        seen |= near
    print(-1)


main()
