import sys


def main():
    _, start, *hands = map(int, sys.stdin.buffer.read().split())
    after = [0] + hands

    slow = fast = start
    while after[after[fast]]:
        slow = after[slow]
        fast = after[after[fast]]

    at = after[slow]
    after[slow] = 0
    back = 0
    while at:
        after[at], back, at = back, at, after[at]

    order = []
    front = start
    while front:
        order.append(front)
        front = after[front]
        if back:
            order.append(back)
            back = after[back]

    print(*order)


main()
