def main():
    days = int(input())
    mod = 1000000007

    def join(a, b):
        columns = list(zip(*b))
        return [[sum(x * y for x, y in zip(row, column)) % mod for column in columns] for row in a]

    step = [[0] * 6 for _ in range(6)]
    for free in range(2):
        for short in range(3):
            row = step[3 * free + short]
            row[3 * free] += 1
            if short < 2:
                row[3 * free + short + 1] += 1
            if free == 0:
                row[3] += 1

    result = [[1, 0, 0, 0, 0, 0]]
    while days:
        if days % 2:
            result = join(result, step)
        step = join(step, step)
        days //= 2
    print(sum(result[0]) % mod)


main()
