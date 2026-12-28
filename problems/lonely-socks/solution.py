import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]

    latest = {}
    before = [0] * (n + 1)
    for sock, colour in enumerate(data[2 : n + 2], 1):
        before[sock] = latest.get(colour, 0)
        latest[colour] = sock

    questions = [[] for _ in range(n + 1)]
    for i in range(q):
        a, b = data[n + 2 + 2 * i], data[n + 3 + 2 * i]
        questions[b].append((a - 1, i))

    tree = [0] * (n + 1)

    def change(at, by):
        while at <= n:
            tree[at] += by
            at += at & -at

    def up_to(at):
        total = 0
        while at:
            total += tree[at]
            at &= at - 1
        return total

    answers = [0] * q
    for sock in range(1, n + 1):
        change(sock, 1)
        last = before[sock]
        if last:
            change(last, -2)
            if before[last]:
                change(before[last], 1)
        if questions[sock]:
            everything = up_to(sock)
            for a, i in questions[sock]:
                answers[i] = everything - up_to(a)

    print("\n".join(map(str, answers)))


main()
