PRIME = 1_000_000_007


def multiply(a, b):
    return [[sum(x * y for x, y in zip(line, column)) % (PRIME - 1) for column in zip(*b)] for line in a]


def main():
    n, k = map(int, input().split())
    first, second, third = map(int, input().split())
    step = [[0, 0, 1, 0], [1, 0, 1, 0], [0, 1, 1, 0], [0, 0, 1, 1]]
    rows = [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]]
    steps = n - 1
    while steps:
        if steps & 1:
            rows = multiply(rows, step)
        step = multiply(step, step)
        steps >>= 1
    answer = 1
    for base, row in zip((first, second, third, k), rows):
        answer = answer * pow(base, row[0], PRIME) % PRIME
    print(answer)


main()
