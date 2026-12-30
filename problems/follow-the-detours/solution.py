import sys


def main():
    n, *links = map(int, sys.stdin.buffer.read().split())
    order = []
    waiting = [1]
    while waiting:
        note = waiting.pop()
        while note:
            order.append(note)
            after, detour = links[2 * note - 2 : 2 * note]
            if detour:
                waiting.append(after)
                note = detour
            else:
                note = after
    print(*order)


main()
