import sys


def main():
    n, m, k, *prices = map(int, sys.stdin.buffer.read().split())
    trains = sorted(prices[:n])
    hotels = sorted(prices[n:])

    def trips_up_to(price):
        trips = 0
        fit = m
        for train in trains:
            while fit and train + hotels[fit - 1] > price:
                fit -= 1
            trips += fit
        return trips

    low = trains[0] + hotels[0]
    high = trains[-1] + hotels[-1]
    while low < high:
        middle = (low + high) // 2
        if trips_up_to(middle) >= k:
            high = middle
        else:
            low = middle + 1

    print(low)


main()
