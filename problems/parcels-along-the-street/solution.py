import sys


def main():
    _, street, *lines = sys.stdin.read().splitlines()
    size = 1
    while size < len(street):
        size *= 2
    done = [0] * (2 * size)
    bag = [0] * (2 * size)
    wishes = [0] * (2 * size)
    for i, house in enumerate(street, size):
        bag[i] = int(house == "P")
        wishes[i] = int(house == "W")

    def renew(i):
        left = 2 * i
        right = left + 1
        more = min(bag[left], wishes[right])
        done[i] = done[left] + done[right] + more
        bag[i] = bag[left] + bag[right] - more
        wishes[i] = wishes[left] + wishes[right] - more

    for i in range(size - 1, 0, -1):
        renew(i)

    for line in lines:
        kind, a, *rest = map(int, line.split())
        a += size - 1
        if kind == 1:
            bag[a], wishes[a] = wishes[a], bag[a]
            while a > 1:
                a //= 2
                renew(a)
            continue
        b = rest[0] + size
        first = []
        last = []
        while a < b:
            if a % 2:
                first.append(a)
                a += 1
            if b % 2:
                b -= 1
                last.append(b)
            a //= 2
            b //= 2
        total = carried = 0
        for i in first + last[::-1]:
            more = min(carried, wishes[i])
            total += done[i] + more
            carried += bag[i] - more
        print(total)


main()
