import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    letters = list(data[2])
    mod = (1 << 61) - 1
    base = 911382323
    powers = [1] * n
    for i in range(1, n):
        powers[i] = powers[i - 1] * base % mod

    forwards = [0] * (n + 1)
    backwards = [0] * (n + 1)
    for i, letter in enumerate(letters):
        forwards[i + 1] = letter * powers[i] % mod
        backwards[i + 1] = letter * powers[n - 1 - i] % mod
    for i in range(1, n + 1):
        above = i + (i & -i)
        if above <= n:
            forwards[above] += forwards[i]
            backwards[above] += backwards[i]

    answers = []
    for at in range(3, 3 + 3 * m, 3):
        a = int(data[at + 1])
        if data[at] == b"1":
            letter = data[at + 2][0]
            difference = letter - letters[a - 1]
            letters[a - 1] = letter
            left = difference * powers[a - 1] % mod
            right = difference * powers[n - a] % mod
            while a <= n:
                forwards[a] += left
                backwards[a] += right
                a += a & -a
            continue
        b = int(data[at + 2])
        left = right = 0
        i = b
        while i:
            left += forwards[i]
            right += backwards[i]
            i &= i - 1
        i = a - 1
        while i:
            left -= forwards[i]
            right -= backwards[i]
            i &= i - 1
        fine = (left * powers[n - b] - right * powers[a - 1]) % mod == 0
        answers.append("yes" if fine else "no")
    print("\n".join(answers))


main()
