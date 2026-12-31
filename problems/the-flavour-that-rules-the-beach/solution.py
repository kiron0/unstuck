import sys
from bisect import bisect_left, bisect_right
from itertools import accumulate


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    vans = data[2:n + 2]
    starts = [van - 1 for van in data[n + 2::2]]
    ends = data[n + 3::2]

    places = {}
    for i, flavour in enumerate(vans):
        places.setdefault(flavour, []).append(i)

    guesses = [0] * q
    for digit in range(17):
        totals = [0, *accumulate([flavour >> digit & 1 for flavour in vans])]
        value = 1 << digit
        guesses = [
            guess + value if 2 * (totals[b] - totals[a]) > b - a else guess
            for guess, a, b in zip(guesses, starts, ends)
        ]

    answers = []
    for guess, a, b in zip(guesses, starts, ends):
        row = places.get(guess, ())
        count = bisect_right(row, b - 1) - bisect_left(row, a)
        answers.append(guess if 2 * count > b - a else 0)
    print("\n".join(map(str, answers)))


main()
