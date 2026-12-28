def main():
    n, limit = map(int, input().split())

    lightest = [0]
    for _ in range(n):
        weight, joy = map(int, input().split())
        with_it = [limit + 1] * joy + [total + weight for total in lightest]
        lightest += [limit + 1] * joy
        lightest = list(map(min, lightest, with_it))

    print(max(joy for joy, weight in enumerate(lightest) if weight <= limit))


main()
