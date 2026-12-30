def main():
    n, k = map(int, input().split())
    row = [0] * k
    tests = before = 0
    while row[-1] < n:
        before = row[-1]
        row = [now + less + 1 for now, less in zip(row, [0] + row)]
        tests += 1
    print(tests, n - before)


main()
