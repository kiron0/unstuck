import sys
from math import gcd


def play(start, other, goal):
    first = start
    second = 0
    steps = 1
    while first != goal and second != goal:
        room = other - second
        if first <= room:
            second += first
            first = 0
        else:
            first -= room
            second = other
        steps += 1
        if first == goal or second == goal:
            break
        if first == 0:
            first = start
        else:
            second = 0
        steps += 1
    return steps


def main():
    a, b, c = map(int, sys.stdin.read().split())
    if c in (a, b):
        print(1)
    elif c > max(a, b) or c % gcd(a, b):
        print(-1)
    else:
        print(min(play(a, b, c), play(b, a, c)))


main()
