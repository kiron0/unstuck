import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]

    older = [0, 1] + data[2 : n + 1]
    depth = [0] * (n + 1)
    for recipe in range(2, n + 1):
        depth[recipe] = depth[older[recipe]] + 1

    jumps = [older]
    while 1 << len(jumps) < n:
        half = jumps[-1]
        jumps.append([half[recipe] for recipe in half])
    jumps.reverse()

    answers = []
    for i in range(n + 1, n + 1 + 2 * q, 2):
        a, b = data[i], data[i + 1]
        if depth[a] < depth[b]:
            a, b = b, a
        gap = depth[a] - depth[b]
        size = 1 << len(jumps) - 1
        for jump in jumps:
            if gap >= size:
                a = jump[a]
                gap -= size
            size >>= 1
        if a != b:
            for jump in jumps:
                if jump[a] != jump[b]:
                    a, b = jump[a], jump[b]
            a = older[a]
        answers.append(a)

    print("\n".join(map(str, answers)))


main()
