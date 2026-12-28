from functools import cache


def main():
    a, b, d = map(int, input().split())

    @cache
    def ways(length, first):
        if length == 1:
            return 1
        return sum(ways(length - 1, digit) for digit in range(10) if abs(first - digit) >= d)

    def below(border):
        shape = list(map(int, str(border)))
        size = len(shape)
        count = sum(ways(length, first) for length in range(1, size) for first in range(1, 10))
        count += sum(ways(size, first) for first in range(1, shape[0]))
        for i in range(1, size):
            last = shape[i - 1]
            count += sum(ways(size - i, digit) for digit in range(shape[i]) if abs(last - digit) >= d)
            if abs(last - shape[i]) < d:
                break
        return count

    print(below(b + 1) - below(a))


main()
