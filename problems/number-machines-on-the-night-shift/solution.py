def main():
    m, rounds, value = map(int, input().split())
    mod = 1000000007
    factor, shift = 1, 0
    for _ in range(m):
        a, b = map(int, input().split())
        shift = (shift * a + b) % mod
        factor = factor * a % mod
    while rounds:
        if rounds % 2:
            value = (value * factor + shift) % mod
        shift = (shift * factor + shift) % mod
        factor = factor * factor % mod
        rounds //= 2
    print(value)


main()
