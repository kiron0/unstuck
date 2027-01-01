import sys
from collections import deque


def main():
    _, *events = sys.stdin.read().splitlines()
    head, tail = deque(), deque()
    left = []
    for event in events:
        kind, place, *person = event.split()
        if kind == "join":
            if place == "front":
                head.appendleft(person[0])
            elif place == "middle":
                head.append(person[0])
            else:
                tail.append(person[0])
        elif not tail:
            left.append("-1")
        elif place == "back":
            left.append(tail.pop())
        elif place == "middle":
            left.append(head.pop() if len(head) == len(tail) else tail.popleft())
        else:
            left.append((head or tail).popleft())
        if len(head) > len(tail):
            tail.appendleft(head.pop())
        elif len(tail) > len(head) + 1:
            head.append(tail.popleft())
    print("\n".join(left))


main()
