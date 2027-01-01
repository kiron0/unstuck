import sys

PRIME = 1000003


def main():
    lines = sys.stdin.read().strip().split("\n")
    n, m = map(int, lines[0].split())
    tests = [list(map(int, line.split())) for line in lines[1:]]
    used = 0

    for column in range(m):
        chosen = next((row for row in range(used, n) if tests[row][column]), None)
        if chosen is None:
            continue
        tests[chosen], tests[used] = tests[used], tests[chosen]
        partner = pow(tests[used][column], PRIME - 2, PRIME)
        test = [value * partner % PRIME for value in tests[used]]
        tests[used] = test
        for row in range(n):
            if row != used and tests[row][column]:
                times = PRIME - tests[row][column]
                tests[row] = [(a + times * b) % PRIME for a, b in zip(tests[row], test)]
        used += 1

    if any(test[m] for test in tests[used:]):
        print("none")
    elif used < m:
        print("many", m - used)
    else:
        print(*(test[m] for test in tests[:m]))


main()
