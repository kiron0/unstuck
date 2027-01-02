import sys
from collections import deque


def main():
    lines = sys.stdin.read().splitlines()
    groups = deque()
    answers = []
    for line in lines[1:]:
        kind, *numbers = map(int, line.split())
        if kind == 1:
            groups.append(numbers)
            continue
        needed = numbers[0]
        total = 0
        while needed:
            group = groups[0]
            taken = min(needed, group[1])
            total += taken * group[0]
            needed -= taken
            group[1] -= taken
            if group[1] == 0:
                groups.popleft()
        answers.append(total)
    print("\n".join(map(str, answers)))


main()
