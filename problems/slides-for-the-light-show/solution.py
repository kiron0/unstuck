import sys
from bisect import bisect_left, bisect_right


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[:2]
    slides = sorted(set(data[2 : 2 + n]))
    answers = []
    for i in range(2 + n, 2 + n + 2 * q, 2):
        x, limit = data[i], data[i + 1]
        low = 0
        high = bisect_right(slides, limit)
        if not high:
            answers.append(-1)
            continue
        start = 0
        digit = 29
        while high - low > 1:
            value = 1 << digit
            middle = bisect_left(slides, start + value, low, high)
            if middle == high or (middle > low and x & value):
                high = middle
            else:
                low = middle
                start += value
            digit -= 1
        answers.append(slides[low] ^ x)
    print("\n".join(map(str, answers)))


main()
