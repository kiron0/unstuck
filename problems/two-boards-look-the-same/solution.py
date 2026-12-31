import sys
from collections import defaultdict


def main():
    _, *buttons = map(int, sys.stdin.read().split())
    count = defaultdict(int)
    total = defaultdict(int)
    count[0] = 1
    lamps = 0
    ways = 0
    for place, button in enumerate(buttons, 1):
        lamps ^= button
        ways += count[lamps] * (place - 1) - total[lamps]
        count[lamps] += 1
        total[lamps] += place
    print(ways)


main()
