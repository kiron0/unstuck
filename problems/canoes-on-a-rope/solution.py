import sys


def main():
    n, k, first, *ropes = map(int, sys.stdin.buffer.read().split())
    behind = [first, *ropes]
    order = []
    canoe = first
    while canoe:
        order.append(canoe)
        canoe = behind[canoe]
    for start in range(0, n - k + 1, k):
        order[start : start + k] = reversed(order[start : start + k])
    for canoe, next in zip([0, *order], [*order, 0]):
        behind[canoe] = next
    print(behind[0])
    print(*behind[1:])


main()
