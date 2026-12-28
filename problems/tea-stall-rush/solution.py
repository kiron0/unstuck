import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, minutes = data[0], data[1]

    change = [0] * (minutes + 2)
    for l, r in zip(data[2 : 2 + 2 * n : 2], data[3 : 3 + 2 * n : 2]):
        change[l] += 1
        change[r + 1] -= 1

    guests = best = 0
    when = 1
    for t in range(1, minutes + 1):
        guests += change[t]
        if guests > best:
            best = guests
            when = t

    print(when, best)


main()
