from collections import deque


def main():
    n, k = map(int, input().split())
    places = deque(range(n))
    pile = [0] * n
    for card in range(1, n + 1):
        pile[places.popleft()] = card
        places.rotate(-k)
    print(*pile)


main()
