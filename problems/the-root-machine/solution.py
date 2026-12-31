import sys
from math import isqrt


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    size = 1
    while size < n:
        size *= 2
    sums = [1] * (2 * size)
    sums[size : size + n] = data[2 : 2 + n]
    for block in range(size - 1, 0, -1):
        sums[block] = sums[2 * block] + sums[2 * block + 1]

    def roll(block, low, length, start, end):
        if length == 1:
            sums[block] = isqrt(sums[block])
            return
        half = length // 2
        middle = low + half
        left = 2 * block
        if start < middle and sums[left] != half:
            roll(left, low, half, start, end)
        if end > middle and sums[left + 1] != half:
            roll(left + 1, middle, half, start, end)
        sums[block] = sums[left] + sums[left + 1]

    answers = []
    for i in range(2 + n, len(data), 3):
        start = data[i + 1] - 1
        end = data[i + 2]
        if data[i] == 1:
            if sums[1] != size:
                roll(1, 0, size, start, end)
            continue
        start += size
        end += size
        total = 0
        while start < end:
            if start & 1:
                total += sums[start]
                start += 1
            if end & 1:
                end -= 1
                total += sums[end]
            start >>= 1
            end >>= 1
        answers.append(total)
    print("\n".join(map(str, answers)))


main()
