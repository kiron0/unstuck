import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    trees = sorted(zip(data[1::2], data[2::2]))
    places = {x * 20000 + y for x, y in trees}
    squares = largest = 0
    for i, (x, y) in enumerate(trees):
        for right, top in trees[i + 1 :]:
            if top < y or right == x:
                continue
            turned = (right - x) + (y - top) * 20000
            if x * 20000 + y + turned in places and right * 20000 + top + turned in places:
                squares += 1
                area = (right - x) ** 2 + (top - y) ** 2
                if area > largest:
                    largest = area
    print(squares, largest)


main()
