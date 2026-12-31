from itertools import accumulate

MOD = 1000000007


def main():
    n, k = map(int, input().split())
    lines = [1] + [0] * k
    for person in range(2, n + 1):
        total = list(accumulate(lines))
        head = total[:person]
        lines = [value % MOD for value in head] + [(b - a) % MOD for a, b in zip(total, total[person:])]
    print(lines[k])


main()
