def main():
    n = int(input())
    cakes = list(map(int, input().split()))

    lead = cakes[:]
    for to in range(1, n):
        right = cakes[to]
        rest = right
        for start in range(to - 1, -1, -1):
            left_way = cakes[start] - rest
            right_way = right - lead[start]
            rest = left_way if left_way > right_way else right_way
            lead[start] = rest

    total = sum(cakes)
    print((total + lead[0]) // 2, (total - lead[0]) // 2)


main()
