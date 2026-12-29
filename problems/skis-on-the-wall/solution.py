import sys
from itertools import accumulate


def main():
    n, q, *data = map(int, sys.stdin.buffer.read().split())
    skis = data[:n]
    lengths = sorted(set(skis))
    number = {length: i for i, length in enumerate(lengths)}
    row = [number[length] for length in skis]

    levels = []
    for bit in reversed(range(len(lengths).bit_length())):
        zeros = [0, *accumulate(1 - (value >> bit & 1) for value in row)]
        levels.append((1 << bit, zeros, zeros[-1]))
        row = [value for value in row if not value >> bit & 1] + [value for value in row if value >> bit & 1]

    answers = []
    for l, r, k in zip(*[iter(data[n:])] * 3):
        l -= 1
        result = 0
        for value, zeros, total in levels:
            before, until = zeros[l], zeros[r]
            if k <= until - before:
                l, r = before, until
            else:
                k -= until - before
                result += value
                l += total - before
                r += total - until
        answers.append(lengths[result])
    print("\n".join(map(str, answers)))


main()
