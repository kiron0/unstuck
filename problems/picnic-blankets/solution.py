def main():
    n, m, k = map(int, input().split())

    above = [0] * m
    blankets = 0
    for _ in range(n):
        left = diagonal = 0
        row = []
        for cell, up in zip(input(), above):
            if cell == "#":
                left = 0
            else:
                if up < left:
                    left = up
                if diagonal < left:
                    left = diagonal
                left += 1
                if left >= k:
                    blankets += left - k + 1
            diagonal = up
            row.append(left)
        above = row

    print(blankets)


main()
