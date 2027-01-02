PRIME = 1_000_000_007


def multiply(a, b):
    return [[sum(x * y for x, y in zip(row, column)) % PRIME for column in zip(*b)] for row in a]


def main():
    n = int(input())
    ways = [[1, 1, 2]]
    power = [[0, 0, 1], [1, 0, 0], [0, 1, 2]]
    while n:
        if n & 1:
            ways = multiply(ways, power)
        power = multiply(power, power)
        n >>= 1
    print(ways[0][0])


main()
