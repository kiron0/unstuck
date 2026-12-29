def main():
    n = int(input())
    bells = list(map(int, input().split()))
    rows = [[0] * n for _ in range(n)]
    cols = [[0] * n for _ in range(n)]
    for left in range(n - 3, -1, -1):
        row = rows[left]
        for right in range(left + 2, n):
            outer = bells[left] * bells[right]
            inside = slice(left + 1, right)
            total = max([a + outer * bell + b for a, bell, b in zip(row[inside], bells[inside], cols[right][inside])])
            row[right] = cols[right][left] = total
    print(rows[0][n - 1])


main()
