def main():
    n = int(input())
    guests = input().split()
    visits = {}
    until_now = []
    for guest in guests:
        visits[guest] = visits.get(guest, 0) + 1
        until_now.append(visits[guest])

    tree = [0] * (n + 1)
    pairs = 0
    for guest, count in zip(reversed(guests), reversed(until_now)):
        i = count - 1
        while i > 0:
            pairs += tree[i]
            i &= i - 1
        i = visits[guest] - count + 1
        while i <= n:
            tree[i] += 1
            i += i & -i
    print(pairs)


main()
