import sys
from math import gcd


def main():
    read = sys.stdin.buffer.readline
    n, q = map(int, read().split())
    tree = [0] * n + list(map(int, read().split()))
    for part in range(n - 1, 0, -1):
        tree[part] = gcd(tree[2 * part], tree[2 * part + 1])

    def fits(l, r, x):
        bad = 0
        l += n - 1
        r += n
        while l < r:
            if l & 1:
                if tree[l] % x:
                    if bad:
                        return False
                    bad = l
                l += 1
            if r & 1:
                r -= 1
                if tree[r] % x:
                    if bad:
                        return False
                    bad = r
            l >>= 1
            r >>= 1
        while 0 < bad < n:
            bad *= 2
            if tree[bad] % x:
                if tree[bad + 1] % x:
                    return False
            else:
                bad += 1
        return True

    answers = []
    for _ in range(q):
        kind, a, b, *rest = map(int, read().split())
        if kind == 1:
            answers.append("yes" if fits(a, b, rest[0]) else "no")
        else:
            up = a + n - 1
            tree[up] = b
            while up > 1:
                up >>= 1
                tree[up] = gcd(tree[2 * up], tree[2 * up + 1])
    print("\n".join(answers))


main()
