import sys


def main():
    n, m, *wishes = map(int, sys.stdin.read().split())

    def setting(wish):
        return 2 * (abs(wish) - 1) + (wish > 0)

    forces = [[] for _ in range(2 * n)]
    for i in range(0, 2 * m, 2):
        one, other = setting(wishes[i]), setting(wishes[i + 1])
        forces[one ^ 1].append(other)
        forces[other ^ 1].append(one)

    chosen = [False] * (2 * n)

    def works(first):
        changed = [first]
        chosen[first] = True
        for current in changed:
            for after in forces[current]:
                if chosen[after]:
                    continue
                if chosen[after ^ 1]:
                    for old in changed:
                        chosen[old] = False
                    return False
                chosen[after] = True
                changed.append(after)
        return True

    for off in range(0, 2 * n, 2):
        if chosen[off] or chosen[off + 1]:
            continue
        if not works(off) and not works(off + 1):
            print(-1)
            return

    print("".join("1" if chosen[2 * lamp + 1] else "0" for lamp in range(n)))


main()
