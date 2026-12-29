import sys


def main():
    n, _, *data = map(int, sys.stdin.buffer.read().split())
    size = n + 3
    counts, places, squares = [0] * size, [0] * size, [0] * size

    def change(place, value):
        first = value * place
        second = first * place
        i = place
        while i < size:
            counts[i] += value
            places[i] += first
            squares[i] += second
            i += i & -i

    def until(house):
        count = place = square = 0
        i = house
        while i:
            count += counts[i]
            place += places[i]
            square += squares[i]
            i &= i - 1
        return (count * (house + 1) * (house + 2) - place * (2 * house + 3) + square) // 2

    answers = []
    for kind, a, b in zip(data[::3], data[1::3], data[2::3]):
        if kind == 1:
            change(a, 1)
            change(b + 1, a - b - 2)
            change(b + 2, b - a + 1)
        else:
            answers.append(until(b) - until(a - 1))
    print(*answers, sep="\n")


main()
