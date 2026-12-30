import sys


def main():
    _, k, *places = map(int, sys.stdin.buffer.read().split())
    places.sort()

    def choose(distance):
        chosen = []
        free = places[0]
        for place in places:
            if place >= free:
                chosen.append(place)
                free = place + distance
        return chosen

    works, fails = 1, (places[-1] - places[0]) // (k - 1) + 1
    while fails - works > 1:
        middle = (works + fails) // 2
        if len(choose(middle)) >= k:
            works = middle
        else:
            fails = middle
    print(works)
    print(*choose(works)[:k])


main()
