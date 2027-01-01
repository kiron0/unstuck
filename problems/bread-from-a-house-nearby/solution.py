import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    width = 1
    while width < n:
        width *= 2
    never = 10 ** 10
    before = [never] * (2 * width)
    after = [never] * (2 * width)
    for i in range(n):
        before[width + i] = data[2 + i] - i
        after[width + i] = data[2 + i] + i
    for i in range(width - 1, 0, -1):
        before[i] = min(before[2 * i], before[2 * i + 1])
        after[i] = min(after[2 * i], after[2 * i + 1])

    answers = []
    at = n + 2
    for _ in range(q):
        house = data[at + 1] - 1
        i = width + house
        if data[at] == 1:
            price = data[at + 2]
            at += 3
            left = before[i] = price - house
            right = after[i] = price + house
            while i > 1:
                other = before[i ^ 1]
                if other < left:
                    left = other
                other = after[i ^ 1]
                if other < right:
                    right = other
                i >>= 1
                before[i] = left
                after[i] = right
            continue
        at += 2
        left = before[i]
        right = after[i]
        while i > 1:
            if i & 1:
                if before[i - 1] < left:
                    left = before[i - 1]
            elif after[i + 1] < right:
                right = after[i + 1]
            i >>= 1
        answers.append(min(left + house, right - house))
    print("\n".join(map(str, answers)))


main()
