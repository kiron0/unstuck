import sys


def main():
    n, p, k = map(int, sys.stdin.readline().split())
    people = [tuple(map(int, sys.stdin.readline().split())) for _ in range(n)]
    people.sort(reverse=True)
    best = [0] + [float("-inf")] * (2 ** p - 1)
    plan = []
    for group in range(2 ** p - 1, -1, -1):
        roles = [role for role in range(p) if group >> role & 1]
        plan.append((group, len(roles), [(group ^ 1 << role, role + 1) for role in roles]))
    for i, person in enumerate(people):
        for group, size, options in plan:
            total = best[group]
            if i - size < k:
                total += person[0]
            for smaller, role in options:
                other = best[smaller] + person[role]
                if other > total:
                    total = other
            best[group] = total
    print(best[-1])


main()
