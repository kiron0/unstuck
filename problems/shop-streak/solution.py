import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    size = 1
    while size < n:
        size *= 2

    none = -(10**18)
    parts = [(0, none, none, none)] * (2 * size)
    for day in range(n):
        value = data[2 + day]
        parts[size + day] = (value, value, value, value)

    def combine(left, right):
        left_sum, left_head, left_tail, left_best = left
        right_sum, right_head, right_tail, right_best = right
        head = left_sum + right_head
        tail = right_sum + left_tail
        best = left_tail + right_head
        if left_head > head:
            head = left_head
        if right_tail > tail:
            tail = right_tail
        if left_best > best:
            best = left_best
        if right_best > best:
            best = right_best
        return left_sum + right_sum, head, tail, best

    for at in range(size - 1, 0, -1):
        parts[at] = combine(parts[2 * at], parts[2 * at + 1])

    answers = []
    for i in range(2 + n, 2 + n + 2 * q, 2):
        at = size + data[i] - 1
        value = data[i + 1]
        parts[at] = (value, value, value, value)
        at >>= 1
        while at:
            parts[at] = combine(parts[2 * at], parts[2 * at + 1])
            at >>= 1
        answers.append(parts[1][3])

    print("\n".join(map(str, answers)))


main()
