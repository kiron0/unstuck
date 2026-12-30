import sys
from bisect import bisect_left


def main():
    n, _, *data = map(int, sys.stdin.buffer.read().split())
    boxes, wishes = data[:n], data[n:]
    start = bisect_left(boxes, True, key=lambda box: box <= boxes[-1])
    order = boxes[start:] + boxes[:start]
    answers = []
    for wish in wishes:
        place = bisect_left(order, wish)
        answers.append(0 if place == n else (start + place) % n + 1)
    print(*answers)


main()
