def stretches_inside(days, low, high):
    total = length = 0
    for degrees in days:
        length = length + 1 if low <= degrees <= high else 0
        total += length
    return total


def main():
    _, a, b = map(int, input().split())
    days = list(map(int, input().split()))
    with_cold = stretches_inside(days, a, b) - stretches_inside(days, a + 1, b)
    only_cold = stretches_inside(days, a, b - 1) - stretches_inside(days, a + 1, b - 1)
    print(with_cold - only_cold)


main()
