import sys


def main():
    _, *names = sys.stdin.read().split()

    step = {}
    guests = [0]
    for name in names:
        at = 0
        for letter in name:
            way = (at, letter)
            if way not in step:
                step[way] = len(guests)
                guests.append(0)
            at = step[way]
            guests[at] += 1

    badges = []
    for name in names:
        at = 0
        length = 0
        for letter in name:
            at = step[at, letter]
            length += 1
            if guests[at] == 1:
                break
        badges.append(name[:length])

    print("\n".join(badges))


main()
