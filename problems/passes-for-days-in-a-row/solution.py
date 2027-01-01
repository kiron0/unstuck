import sys
from collections import Counter


def main():
    _, k, *tickets = map(int, sys.stdin.read().split())
    left = Counter(tickets)
    begins = []
    for day in sorted(left):
        guests = left[day]
        if guests == 0:
            continue
        for following in range(day, day + k):
            if left.get(following, 0) < guests:
                print("none")
                return
            left[following] -= guests
        begins += [day] * guests
    print(*begins)


main()
