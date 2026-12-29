import sys


def main():
    size, *lines = sys.stdin.read().strip().split("\n")
    n = int(size.split()[0])
    front = [0] * (n + 1)
    behind = [0] * (n + 1)
    for line in lines:
        kind, *cars = line.split()
        if kind == "join":
            a, b = map(int, cars)
            behind[a] = b
            front[b] = a
        else:
            a = int(cars[0])
            behind[front[a]] = 0
            front[a] = 0

    trains = []
    for first in range(1, n + 1):
        if front[first]:
            continue
        cars = []
        car = first
        while car:
            cars.append(car)
            car = behind[car]
        trains.append(" ".join(map(str, cars)))
    print("\n".join(trains))


main()
