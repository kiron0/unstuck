import sys
from math import gcd

SMALL = (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37)


def prime(n):
    for base in SMALL:
        if n % base == 0:
            return n == base
    odd = n - 1
    halvings = 0
    while odd % 2 == 0:
        odd //= 2
        halvings += 1
    for base in SMALL:
        power = pow(base, odd, n)
        if power in (1, n - 1):
            continue
        for _ in range(halvings - 1):
            power = power * power % n
            if power == n - 1:
                break
        else:
            return False
    return True


def divisor(n):
    for base in SMALL:
        if n % base == 0:
            return base
    c = 0
    while True:
        c += 1
        slow = fast = 2
        product = 1
        step = 0
        while True:
            step += 1
            slow = (slow * slow + c) % n
            fast = (fast * fast + c) % n
            fast = (fast * fast + c) % n
            distance = abs(slow - fast)
            if distance:
                following = product * distance % n
                if not following:
                    return gcd(n, distance)
                product = following
                if step % 100:
                    continue
            found = gcd(n, product)
            if found > 1:
                return found
            if not distance:
                break


def factors(n):
    if prime(n):
        return [n]
    part = divisor(n)
    return factors(part) + factors(n // part)


def main():
    _, *orders = map(int, sys.stdin.read().split())
    for cookies in orders:
        print(*sorted(factors(cookies)))


main()
