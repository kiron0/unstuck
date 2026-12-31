import sys


def main():
    mod = 1000000007
    _, *numbers = map(int, sys.stdin.buffer.read().split())
    parties = list(zip(numbers[::2], numbers[1::2]))
    most = max(n for n, _ in parties)

    away = [1, 0]
    factorial = [1, 1]
    for m in range(2, most + 1):
        away.append((m - 1) * (away[-1] + away[-2]) % mod)
        factorial.append(factorial[-1] * m % mod)
    inverse = [1] * (most + 1)
    inverse[most] = pow(factorial[most], mod - 2, mod)
    for m in range(most, 0, -1):
        inverse[m - 1] = inverse[m] * m % mod

    answers = []
    for n, k in parties:
        choices = factorial[n] * inverse[k] % mod * inverse[n - k] % mod
        answers.append(choices * away[n - k] % mod)
    print("\n".join(map(str, answers)))


main()
