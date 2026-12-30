from math import isqrt


def main():
    a, b = map(int, input().split())
    root = isqrt(b)
    small = bytearray(b"\1") * (root + 1)
    roll = bytearray(b"\1") * (b - a + 1)
    if a == 1:
        roll[0] = 0
    for prime in range(2, root + 1):
        if not small[prime]:
            continue
        if prime * prime <= root:
            small[prime * prime :: prime] = bytes(len(range(prime * prime, root + 1, prime)))
        first = max(prime, -(-a // prime)) * prime - a
        if first < len(roll):
            roll[first::prime] = bytes(len(range(first, len(roll), prime)))
    print(sum(roll), max(map(len, roll.split(b"\1"))))


main()
