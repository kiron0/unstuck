MOD = 1_000_000_007


def multiply(a, b):
    columns = list(zip(*b))
    return [[sum(x * y for x, y in zip(row, column)) % MOD for column in columns] for row in a]


def main():
    n = int(input())
    first = [1, 1, 2, 4, 7]
    if n < 5:
        print(first[n])
        return

    step = [
        [1, 1, 0, 1, 1],
        [1, 0, 0, 0, 0],
        [0, 1, 0, 0, 0],
        [0, 0, 1, 0, 0],
        [0, 0, 0, 1, 0],
    ]
    power = [[int(i == j) for j in range(5)] for i in range(5)]
    left = n - 4
    while left:
        if left % 2:
            power = multiply(power, step)
        step = multiply(step, step)
        left //= 2

    print(sum(x * y for x, y in zip(power[0], reversed(first))) % MOD)


main()
