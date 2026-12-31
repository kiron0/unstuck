import sys


def main():
    _, *numbers = map(int, sys.stdin.read().split())
    boats = sorted(zip(numbers[::2], numbers[1::2]))

    lead_distance = 0
    lead_speed = 1
    groups = 0
    size = 0
    largest = 0
    for distance, speed in boats:
        if distance * lead_speed > lead_distance * speed:
            lead_distance = distance
            lead_speed = speed
            groups += 1
            size = 0
        size += 1
        largest = max(largest, size)
    print(groups, largest)


main()
