def main():
    k, m = map(int, input().split())
    rows = list(map(int, input().split()))
    stencils = list(map(int, input().split()))
    if m <= k:
        print(rows[m - 1])
        return
    table = [stencils] + [[-1 if j == i - 1 else 0 for j in range(k)] for i in range(1, k)]

    def times(table, values):
        result = []
        for line in table:
            total = 0
            for a, b in zip(line, values):
                total ^= a & b
            result.append(total)
        return result

    wall = rows[::-1]
    steps = m - k
    while steps:
        if steps % 2:
            wall = times(table, wall)
        steps //= 2
        if steps:
            table = list(zip(*[times(table, column) for column in zip(*table)]))
    print(wall[0])


main()
