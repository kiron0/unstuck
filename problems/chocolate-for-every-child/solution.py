import sys


def main():
    n, m, *boxes = map(int, sys.stdin.buffer.read().split())
    total = sum(boxes)
    never = total + 1
    least = [never] * m
    least[0] = 0
    for box in boxes:
        shift = box % m
        moved = least[-shift:] + least[:-shift] if shift else least
        least = [old if old <= new + box else new + box for old, new in zip(least, moved)]
    print(total - least[total % m])


main()
