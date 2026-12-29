import sys


def main():
    n, *buttons = map(int, sys.stdin.buffer.read().split())
    kept = []
    for button in set(buttons):
        for other in kept:
            button = min(button, button ^ other)
        if button:
            kept.append(button)
            kept.sort(reverse=True)

    best = 0
    for button in kept:
        best = max(best, best ^ button)
    print(best, 2 ** len(kept))


main()
