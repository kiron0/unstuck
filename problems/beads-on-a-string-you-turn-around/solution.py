import sys
from collections import deque


def main():
    beads, _, *actions = sys.stdin.read().split("\n")
    row = deque(beads)
    turned = False
    for action in actions:
        if action == "turn":
            turned = not turned
            continue
        verb, *rest = action.split(" ")
        if verb == "add":
            at_front = (rest[0] == "left") != turned
            (row.appendleft if at_front else row.append)(rest[1])
        elif verb == "take" and row:
            at_front = (rest[0] == "left") != turned
            (row.popleft if at_front else row.pop)()
    if turned:
        row.reverse()
    print("".join(row) or "empty")


main()
