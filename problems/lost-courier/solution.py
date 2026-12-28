import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    follow = [0] + data[1 : 1 + data[0]]

    slow = follow[1]
    fast = follow[follow[1]]
    while fast != 0 and slow != fast:
        slow = follow[slow]
        fast = follow[follow[fast]]

    if fast == 0:
        print(-1)
        return

    first = 1
    while first != slow:
        first = follow[first]
        slow = follow[slow]

    length = 1
    house = follow[first]
    while house != first:
        house = follow[house]
        length += 1

    print(first, length)


main()
