import sys


def main():
    _, *boxes = map(int, sys.stdin.buffer.read().split())
    right = sum(boxes)
    left = 0
    fair = []
    for i, box in enumerate(boxes, 1):
        right -= box
        if left == right:
            fair.append(i)
        left += box
    print(len(fair), fair[0] if fair else 0)


main()
