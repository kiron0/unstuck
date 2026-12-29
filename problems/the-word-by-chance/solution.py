MOD = 1000000007


def multiply(one, other):
    cols = list(zip(*other))
    return [[sum(a * b for a, b in zip(row, col)) % MOD for col in cols] for row in one]


def main():
    word = input().strip()
    n = int(input())
    m = len(word)
    step = [[0] * (m + 1) for _ in range(m + 1)]
    step[m][m] = 26
    for state in range(m):
        for letter in "abcdefghijklmnopqrstuvwxyz":
            text = word[:state] + letter
            step[state][max(size for size in range(state + 2) if text.endswith(word[:size]))] += 1

    row = [[1] + [0] * m]
    while n:
        if n & 1:
            row = multiply(row, step)
        step = multiply(step, step)
        n >>= 1
    print(row[0][m])


main()
