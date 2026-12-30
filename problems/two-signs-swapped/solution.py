import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    numbers = [0] + data[1::3]
    left = [0] + data[2::3]
    right = [0] + data[3::3]
    row = []
    waiting = []
    place = 1
    while place or waiting:
        while place:
            waiting.append(place)
            place = left[place]
        place = waiting.pop()
        row.append(numbers[place])
        place = right[place]
    wrong = [number for number, good in zip(row, sorted(row)) if number != good]
    print(*sorted(wrong))


main()
