import sys


def main():
    n, mule, *cards = map(int, sys.stdin.buffer.read().split())
    loads = [0] + cards[::2]
    behind = [0] + cards[1::2]

    def join(early, late):
        last = 0
        while early and late:
            if loads[early] <= loads[late]:
                behind[last] = last = early
                early = behind[early]
            else:
                behind[last] = last = late
                late = behind[late]
        behind[last] = early or late
        return behind[0]

    shelf = [0] * 20
    while mule:
        line = mule
        mule = behind[mule]
        behind[line] = 0
        place = 0
        while shelf[place]:
            line = join(shelf[place], line)
            shelf[place] = 0
            place += 1
        shelf[place] = line

    front = 0
    for earlier in shelf:
        front = join(earlier, front)
    order = []
    while front:
        order.append(front)
        front = behind[front]
    print(*order)


main()
