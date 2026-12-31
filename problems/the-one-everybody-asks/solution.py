import sys


def main():
    n, _, *numbers = map(int, sys.stdin.buffer.read().split())
    asks = [0] * (n + 1)
    asked = [0] * (n + 1)
    for a in numbers[::2]:
        asks[a] += 1
    for b in numbers[1::2]:
        asked[b] += 1
    wise = (person for person in range(1, n + 1) if asked[person] == n - 1 and not asks[person])
    print(next(wise, -1))


main()
